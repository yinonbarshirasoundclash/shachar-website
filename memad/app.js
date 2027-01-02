(()=>{var s0=Object.defineProperty;var Cx=(n,t,e)=>t in n?s0(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var r0=(n,t)=>{for(var e in t)s0(n,e,{get:t[e],enumerable:!0})};var nn=(n,t,e)=>Cx(n,typeof t!="symbol"?t+"":t,e);var q0=0,$f=1,X0=2;var Er=1,Y0=2,wa=3,js=0,ti=1,si=2,Cr=0,Ta=1,qf=2,Xf=3,Yf=4,Z0=5;var Rr=100,J0=101,j0=102,Q0=103,K0=104,tm=200,em=201,nm=202,im=203,Zf=204,Jf=205,sm=206,rm=207,am=208,om=209,lm=210,cm=211,hm=212,um=213,fm=214,Ic=0,Pc=1,Lc=2,fa=3,Dc=4,Nc=5,Uc=6,Fc=7,jf=0,dm=1,pm=2,ss=0,Qf=1,Kf=2,td=3,ed=4,nd=5,id=6,Aa=7;var sd=300,Cs=301,Qs=302,Vo=303,Ho=304,Oc=1e3,Qi=1001,Bc=1002,an=1003,xh=1004;var rd=1005;var jn=1006,mm=1007;var Ir=1008;var ri=1009,ad=1010,od=1011,Ea=1012,vh=1013,Vi=1014,Ti=1015,Hi=1016,yh=1017,Mh=1018,Pr=1020,ld=35902,cd=35899,hd=1021,ud=1022,Wi=1023,ts=1026,rs=1027,fd=1028,bh=1029,Ks=1030,Sh=1031;var wh=1033,Wo=33776,$o=33777,qo=33778,Xo=33779,Th=35840,Ah=35841,Eh=35842,Ch=35843,Rh=36196,Ih=37492,Ph=37496,Lh=37488,Dh=37489,Yo=37490,Nh=37491,Uh=37808,Fh=37809,Oh=37810,Bh=37811,kh=37812,zh=37813,Gh=37814,Vh=37815,Hh=37816,Wh=37817,$h=37818,qh=37819,Xh=37820,Yh=37821,Zh=36492,Jh=36494,jh=36495,Qh=36283,Kh=36284,Zo=36285,tu=36286;var ho=2300,kc=2301,Cc=2302,Lf=2303,Df=2400,Nf=2401,Uf=2402;var gm=3200;var eu=0,_m=1,Rs="",Bn="srgb",uo="srgb-linear",fo="linear",ke="srgb";var Rc=7680;var xm=519,vm=512,ym=513,Mm=514,dd=515,bm=516,Sm=517,pd=518,md=519,wm=35044;var gd="300 es",wi=2e3,da=2001;function Rx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ix={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ix.Float16Array=Float16Array);function Px(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tm(){let n=po("canvas");return n.style.display="block",n}var a0={},pa=null;function _d(...n){let t="THREE."+n.shift();pa?pa("log",t,...n):console.log(t,...n)}function Am(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ee(...n){n=Am(n);let t="THREE."+n.shift();if(pa)pa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=Am(n);let t="THREE."+n.shift();if(pa)pa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ki(...n){let t=n.join(" ");t in a0||(a0[t]=!0,ee(...n))}function Em(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cm={[Ic]:Ic,[Lc]:Uc,[Dc]:Dc,[fa]:Nc,[Pc]:Pc,[Uc]:Lc,[Fc]:Fc,[Nc]:fa},es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sf=Math.PI/180,zc=180/Math.PI;function Ca(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function Lx(n,t){return(n%t+t)%t}function rf(n,t,e){return(1-e)*n+e*t}function nu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function xd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dx(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=xd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Nx(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=xd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var wd=class wd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wd.prototype.isVector2=!0;var gt=wd,Pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(u!==g||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*g;p<0&&(f=-f,d=-d,m=-m,g=-g,p=-p);let _=1-o;if(p<.9995){let v=Math.acos(p),w=Math.sin(v);_=Math.sin(_*v)/w,o=Math.sin(o*v)/w,l=l*_+f*o,c=c*_+d*o,h=h*_+m*o,u=u*_+g*o}else{l=l*_+f*o,c=c*_+d*o,h=h*_+m*o,u=u*_+g*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Td=class Td{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(o0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(o0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return af.copy(this).projectOnVector(t),this.sub(af)}reflect(t){return this.sub(af.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Td.prototype.isVector3=!0;var D=Td,af=new D,o0=new Pn,Ad=class Ad{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],g=s[0],p=s[3],_=s[6],v=s[1],w=s[4],b=s[7],E=s[2],y=s[5],x=s[8];return r[0]=a*g+o*v+l*E,r[3]=a*p+o*w+l*y,r[6]=a*_+o*b+l*x,r[1]=c*g+h*v+u*E,r[4]=c*p+h*w+u*y,r[7]=c*_+h*b+u*x,r[2]=f*g+d*v+m*E,r[5]=f*p+d*w+m*y,r[8]=f*_+d*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(of.makeScale(t,e)),this}rotate(t){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(of.makeRotation(-t)),this}translate(t,e){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(of.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ad.prototype.isMatrix3=!0;var re=Ad,of=new re,l0=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),c0=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ux(){let n={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[uo]:{primaries:t,whitePoint:i,transfer:fo,toXYZ:l0,fromXYZ:c0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:l0,fromXYZ:c0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}var Re=Ux();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qr,Gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qr===void 0&&(Qr=po("canvas")),Qr.width=t.width,Qr.height=t.height;let s=Qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Qr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ss(e[i]/255)*255):e[i]=Ss(e[i]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fx=0,ma=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lf(s[a].image)):r.push(lf(s[a]))}else r=lf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Ox=0,cf=new D,Qn=class n extends es{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=jn,a=Ir,o=Wi,l=ri,c=n.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Ca(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cf).x}get height(){return this.source.getSize(cf).y}get depth(){return this.source.getSize(cf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oc:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oc:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=sd;Qn.DEFAULT_ANISOTROPY=1;var Ed=class Ed{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],p=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,E=(_+1)/2,y=(h+f)/4,x=(u+g)/4,S=(m+p)/4;return w>b&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=y/i,r=x/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=y/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ed.prototype.isVector4=!0;var Xe=Ed,Vc=class extends es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ma(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Vc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},mo=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _h=class _h{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,g,p)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,g,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=f,_[3]=d,_[7]=m,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _h().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Kr.setFromMatrixColumn(t,0).length(),r=1/Kr.setFromMatrixColumn(t,1).length(),a=1/Kr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f+g*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,g=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bx,t,kx)}lookAt(t,e,i){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),zs.crossVectors(i,hi),zs.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),zs.crossVectors(i,hi)),zs.normalize(),Jl.crossVectors(hi,zs),s[0]=zs.x,s[4]=Jl.x,s[8]=hi.x,s[1]=zs.y,s[5]=Jl.y,s[9]=hi.y,s[2]=zs.z,s[6]=Jl.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],g=i[6],p=i[10],_=i[14],v=i[3],w=i[7],b=i[11],E=i[15],y=s[0],x=s[4],S=s[8],P=s[12],R=s[1],N=s[5],G=s[9],O=s[13],H=s[2],W=s[6],j=s[10],q=s[14],at=s[3],J=s[7],ot=s[11],St=s[15];return r[0]=a*y+o*R+l*H+c*at,r[4]=a*x+o*N+l*W+c*J,r[8]=a*S+o*G+l*j+c*ot,r[12]=a*P+o*O+l*q+c*St,r[1]=h*y+u*R+f*H+d*at,r[5]=h*x+u*N+f*W+d*J,r[9]=h*S+u*G+f*j+d*ot,r[13]=h*P+u*O+f*q+d*St,r[2]=m*y+g*R+p*H+_*at,r[6]=m*x+g*N+p*W+_*J,r[10]=m*S+g*G+p*j+_*ot,r[14]=m*P+g*O+p*q+_*St,r[3]=v*y+w*R+b*H+E*at,r[7]=v*x+w*N+b*W+E*J,r[11]=v*S+w*G+b*j+E*ot,r[15]=v*P+w*O+b*q+E*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],g=t[7],p=t[11],_=t[15],v=l*d-c*f,w=o*d-c*u,b=o*f-l*u,E=a*d-c*h,y=a*f-l*h,x=a*u-o*h;return e*(g*v-p*w+_*b)-i*(m*v-p*E+_*y)+s*(m*w-g*E+_*x)-r*(m*b-g*y+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],g=t[13],p=t[14],_=t[15],v=e*o-i*a,w=e*l-s*a,b=e*c-r*a,E=i*l-s*o,y=i*c-r*o,x=s*c-r*l,S=h*g-u*m,P=h*p-f*m,R=h*_-d*m,N=u*p-f*g,G=u*_-d*g,O=f*_-d*p,H=v*O-w*G+b*N+E*R-y*P+x*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return t[0]=(o*O-l*G+c*N)*W,t[1]=(s*G-i*O-r*N)*W,t[2]=(g*x-p*y+_*E)*W,t[3]=(f*y-u*x-d*E)*W,t[4]=(l*R-a*O-c*P)*W,t[5]=(e*O-s*R+r*P)*W,t[6]=(p*b-m*x-_*w)*W,t[7]=(h*x-f*b+d*w)*W,t[8]=(a*G-o*R+c*S)*W,t[9]=(i*R-e*G-r*S)*W,t[10]=(m*y-g*b+_*v)*W,t[11]=(u*b-h*y-d*v)*W,t[12]=(o*P-a*N-l*S)*W,t[13]=(e*N-i*P+s*S)*W,t[14]=(g*w-m*E-p*v)*W,t[15]=(h*E-u*w+f*v)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,g=a*h,p=a*u,_=o*u,v=l*c,w=l*h,b=l*u,E=i.x,y=i.y,x=i.z;return s[0]=(1-(g+_))*E,s[1]=(d+b)*E,s[2]=(m-w)*E,s[3]=0,s[4]=(d-b)*y,s[5]=(1-(f+_))*y,s[6]=(p+v)*y,s[7]=0,s[8]=(m+w)*x,s[9]=(p-v)*x,s[10]=(1-(f+g))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Kr.set(s[0],s[1],s[2]).length(),o=Kr.set(s[4],s[5],s[6]).length(),l=Kr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Oi.copy(this);let c=1/a,h=1/o,u=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,e.setFromRotationMatrix(Oi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=wi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===wi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===da)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=wi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===wi)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===da)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};_h.prototype.isMatrix4=!0;var Pe=_h,Kr=new D,Oi=new Pe,Bx=new D(0,0,0),kx=new D(1,1,1),zs=new D,Jl=new D,hi=new D,h0=new Pe,u0=new Pn,di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return h0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(h0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return u0.setFromEuler(this),this.setFromQuaternion(u0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zx=0,f0=new D,ta=new Pn,xs=new Pe,jl=new D,no=new D,Gx=new D,Vx=new Pn,d0=new D(1,0,0),p0=new D(0,1,0),m0=new D(0,0,1),g0={type:"added"},Hx={type:"removed"},ea={type:"childadded",child:null},hf={type:"childremoved",child:null},uf=!0,ff=!0,zn=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new di,i=new Pn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new re}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=uf,this.matrixWorldAutoUpdate=ff,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.multiply(ta),this}rotateOnWorldAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.premultiply(ta),this}rotateX(t){return this.rotateOnAxis(d0,t)}rotateY(t){return this.rotateOnAxis(p0,t)}rotateZ(t){return this.rotateOnAxis(m0,t)}translateOnAxis(t,e){return f0.copy(t).applyQuaternion(this.quaternion),this.position.add(f0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(d0,t)}translateY(t){return this.translateOnAxis(p0,t)}translateZ(t){return this.translateOnAxis(m0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?jl.copy(t):jl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(no,jl,this.up):xs.lookAt(jl,no,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),ta.setFromRotationMatrix(xs),this.quaternion.premultiply(ta.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(g0),ea.child=t,this.dispatchEvent(ea),ea.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hx),hf.child=t,this.dispatchEvent(hf),hf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(g0),ea.child=t,this.dispatchEvent(ea),ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,Gx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,Vx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ff}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ff=t}};zn.DEFAULT_UP=new D(0,1,0);var An=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wx={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),_=this._getHandJoint(c,g);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},pr={h:0,s:0,l:0};function df(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=Lx(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=df(a,r,t+1/3),this.g=df(a,r,t),this.b=df(a,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=Bn){function i(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bn){let i=Rm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return Re.workingToColorSpace(On.copy(this),t),Math.round(we(On.r*255,0,255))*65536+Math.round(we(On.g*255,0,255))*256+Math.round(we(On.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Bn){Re.workingToColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==Bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(pr),Bi.s===0&&(Bi.h=pr.h),pr.s===0&&(pr.h=Bi.h);let i=rf(Bi.h,pr.h,e),s=rf(Bi.s,pr.s,e),r=rf(Bi.l,pr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new ue;ue.NAMES=Rm;var go=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ue(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new D,vs=new D,pf=new D,ys=new D,na=new D,ia=new D,_0=new D,mf=new D,gf=new D,_f=new D,xf=new Xe,vf=new Xe,yf=new Xe,_o=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ki.subVectors(s,e),vs.subVectors(i,e),pf.subVectors(t,e);let a=ki.dot(ki),o=ki.dot(vs),l=ki.dot(pf),c=vs.dot(vs),h=vs.dot(pf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(a,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return xf.setScalar(0),vf.setScalar(0),yf.setScalar(0),xf.fromBufferAttribute(t,e),vf.fromBufferAttribute(t,i),yf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xf,r.x),a.addScaledVector(vf,r.y),a.addScaledVector(yf,r.z),a}static isFrontFacing(t,e,i,s){return ki.subVectors(i,e),vs.subVectors(t,e),ki.cross(vs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),ki.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;na.subVectors(s,i),ia.subVectors(r,i),mf.subVectors(t,i);let l=na.dot(mf),c=ia.dot(mf);if(l<=0&&c<=0)return e.copy(i);gf.subVectors(t,s);let h=na.dot(gf),u=ia.dot(gf);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(na,a);_f.subVectors(t,r);let d=na.dot(_f),m=ia.dot(_f);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(ia,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return _0.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(_0,o);let _=1/(p+g+f);return a=g*_,o=f*_,e.copy(i).addScaledVector(na,a).addScaledVector(ia,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ts=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zi):zi.fromBufferAttribute(r,a),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ql.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ql.copy(i.boundingBox)),Ql.applyMatrix4(t.matrixWorld),this.union(Ql)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(io),Kl.subVectors(this.max,io),sa.subVectors(t.a,io),ra.subVectors(t.b,io),aa.subVectors(t.c,io),!Mf($x,sa,ra,aa,Kl)))return!1;Gs.subVectors(ra,sa),Vs.subVectors(aa,ra),mr.subVectors(sa,aa);let e=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-mr.z,mr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,mr.z,0,-mr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-mr.y,mr.x,0];return Mf(e,sa,ra,aa,Kl)?(tc.crossVectors(Gs,Vs),e=[tc.x,tc.y,tc.z],Mf(e,sa,ra,aa,Kl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new D,new D,new D,new D,new D,new D,new D,new D],zi=new D,Ql=new Ts,sa=new D,ra=new D,aa=new D,Gs=new D,Vs=new D,mr=new D,io=new D,Kl=new D,tc=new D,gr=new D,$x=[1,0,0,0,1,0,0,0,1];function Mf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gr.fromArray(n,r);let o=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),l=t.dot(gr),c=e.dot(gr),h=i.dot(gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gn=new D,ec=new gt,qx=0,_n=class extends es{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wm,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?xd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nx(t,this.array)}};var xo=class extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vo=class extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Me=class extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xx=new Ts,so=new D,bf=new D,Ws=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(bf)),this.expandByPoint(so.copy(t.center).sub(bf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yx=0,Si=new Pe,Sf=new zn,oa=new D,ui=new Ts,ro=new Ts,Ji=new D,nc=new D,ic=new D,Ye=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rx(t)?vo:xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,i){return Si.makeTranslation(t,e,i),this.applyMatrix4(Si),this}scale(t,e,i){return Si.makeScale(t,e,i),this.applyMatrix4(Si),this}lookAt(t){return Sf.lookAt(t),Sf.updateMatrix(),this.applyMatrix4(Sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(nc.addVectors(this.boundingBox.min,ui.min),ic.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(nc),this.boundingBox.expandByPoint(ic)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ro.setFromBufferAttribute(o),this.morphTargetsRelative?(nc.addVectors(ui.min,ro.min),ic.addVectors(ui.max,ro.max),ui.expandByPoint(nc),ui.expandByPoint(ic)):(ui.expandByPoint(ro.min),ui.expandByPoint(ro.max))}ui.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ji.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ji));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ji.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(t,c),Ji.add(oa)),s=Math.max(s,i.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new D,l[P]=new D;let h=new D,u=new D,f=new D,d=new gt,m=new gt,g=new gt,p=new D,_=new D;function v(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,N),u.sub(h),f.sub(h),m.sub(d),g.sub(d);let G=1/(m.x*g.y-g.x*m.y);isFinite(G)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(G),_.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(G),o[P].add(p),o[R].add(p),o[N].add(p),l[P].add(_),l[R].add(_),l[N].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,R=w.length;P<R;++P){let N=w[P],G=N.start,O=N.count;for(let H=G,W=Math.min(t.count,G+O);H<W;H+=3)v(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let b=new D,E=new D,y=new D,x=new D;function S(P){y.fromBufferAttribute(s,P),x.copy(y);let R=o[P];b.copy(R),b.sub(y.multiplyScalar(y.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),E.crossVectors(x,R);let G=E.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,G)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ji.fromBufferAttribute(t,e),Ji.normalize(),t.setXYZ(e,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let _=0;_<h;_++)f[m++]=c[d++]}return new _n(f,h,u)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wf=new D,Zx=new D,Jx=new re,Jn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=wf.subVectors(i,e).cross(Zx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(wf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jx.getNormalMatrix(t),s=this.coplanarPoint(wf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jx=0,ns=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=Ta,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zf,this.blendDst=Jf,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bs=new D,Tf=new D,sc=new D,rc=new D,yr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tf.copy(t).add(e).multiplyScalar(.5),sc.copy(e).sub(t).normalize(),rc.copy(this.origin).sub(Tf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sc),o=rc.dot(this.direction),l=-rc.dot(sc),c=rc.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tf).addScaledVector(sc,f),d}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);let i=bs.dot(this.direction),s=bs.dot(bs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,g=e.y-a.y,p=e.z-a.z,_=i.x-a.x,v=i.y-a.y,w=i.z-a.z,b=Math.abs(l),E=Math.abs(c),y=Math.abs(h),x,S,P,R,N,G,O,H,W,j,q,at;if(b>=E&&b>=y?(P=l,G=u,W=m,at=_,l>=0?(x=c,S=h,R=f,N=d,O=g,H=p,j=v,q=w):(x=h,S=c,R=d,N=f,O=p,H=g,j=w,q=v)):E>=y?(P=c,G=f,W=g,at=v,c>=0?(x=h,S=l,R=d,N=u,O=p,H=m,j=w,q=_):(x=l,S=h,R=u,N=d,O=m,H=p,j=_,q=w)):(P=h,G=d,W=p,at=w,h>=0?(x=l,S=c,R=u,N=f,O=m,H=g,j=_,q=v):(x=c,S=l,R=f,N=u,O=g,H=m,j=v,q=_)),P===0)return null;let J=x/P,ot=S/P,St=1/P,Nt=R-J*G,ie=N-ot*G,tt=O-J*W,Ct=H-ot*W,Bt=j-J*at,qt=q-ot*at,Rt=Bt*Ct-qt*tt,Zt=Nt*qt-ie*Bt,He=tt*ie-Ct*Nt;if(s){if(Rt<0||Zt<0||He<0)return null}else if((Rt<0||Zt<0||He<0)&&(Rt>0||Zt>0||He>0))return null;let jt=Rt+Zt+He;if(jt===0)return null;let de=St*(Rt*G+Zt*W+He*at);return(jt>0?de<0:de>0)?null:this.at(de/jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},x0=new Pe,_r=new yr,ac=new Ws,v0=new D,oc=new D,lc=new D,cc=new D,y0=new D,M0=new D,b0=new D,hc=new gt,uc=new gt,fc=new gt,Af=new Xe,dc=new Xe,S0=new D,pc=new D,Le=class extends zn{constructor(t=new Ye,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){dc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Af.fromBufferAttribute(a[c],e),o?dc.addScaledVector(Af,u):dc.addScaledVector(Af.sub(i),u))}i.add(dc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(r),_r.copy(t.ray).recast(t.near),!(ac.containsPoint(_r.origin)===!1&&(_r.intersectSphere(ac,v0)===null||_r.origin.distanceToSquared(v0)>(t.far-t.near)**2))&&(x0.copy(r).invert(),_r.copy(t.ray).applyMatrix4(x0),!(i.boundingBox!==null&&_r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_r)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let p=f[m],_=a[p.materialIndex],v=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=v,E=w;b<E;b+=3){let y=o.getX(b),x=o.getX(b+1),S=o.getX(b+2);s=mc(this,_,t,i,c,h,u,y,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,_=g;p<_;p+=3){let v=o.getX(p),w=o.getX(p+1),b=o.getX(p+2);s=mc(this,a,t,i,c,h,u,v,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let p=f[m],_=a[p.materialIndex],v=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=v,E=w;b<E;b+=3){let y=b,x=b+1,S=b+2;s=mc(this,_,t,i,c,h,u,y,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=m,_=g;p<_;p+=3){let v=p,w=p+1,b=p+2;s=mc(this,a,t,i,c,h,u,v,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Qx(n,t,e,i,s,r,a,o){let l;if(t.side===ti?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===js,o),l===null)return null;pc.copy(o),pc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(pc);return c<e.near||c>e.far?null:{distance:c,point:pc.clone(),object:n}}function mc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,oc),n.getVertexAttribute("position",l,lc),n.getVertexAttribute("position",c,cc);let h=Qx(n,t,e,i,oc,lc,cc,S0);if(h){let u=new D;_o.getBarycoord(S0,oc,lc,cc,u),s&&(n.getVertexAttribute("uv",o,hc),n.getVertexAttribute("uv",l,uc),n.getVertexAttribute("uv",c,fc),h.uv=new gt().addScaledVector(hc,u.x).addScaledVector(uc,u.y).addScaledVector(fc,u.z)),r&&(n.getVertexAttribute("uv1",o,hc),n.getVertexAttribute("uv1",l,uc),n.getVertexAttribute("uv1",c,fc),h.uv1=new gt().addScaledVector(hc,u.x).addScaledVector(uc,u.y).addScaledVector(fc,u.z)),a&&(n.getVertexAttribute("normal",o,y0),n.getVertexAttribute("normal",l,M0),n.getVertexAttribute("normal",c,b0),h.normal=new D().addScaledVector(y0,u.x).addScaledVector(M0,u.y).addScaledVector(b0,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};_o.getNormal(oc,lc,cc,f.normal),h.face=f,h.barycoord=u}return h}var Wc=class extends Qn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=an,h=an,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=new Ws,Kx=new gt(.5,.5),gc=new D,$s=class{constructor(t=new Jn,e=new Jn,i=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],p=r[10],_=r[11],v=r[12],w=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,_-m,E-v).normalize(),s[1].setComponents(c+a,d+h,_+m,E+v).normalize(),s[2].setComponents(c+o,d+u,_+g,E+w).normalize(),s[3].setComponents(c-o,d-u,_-g,E-w).normalize(),i)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,_-p,E-b).normalize();else if(s[4].setComponents(c-l,d-f,_-p,E-b).normalize(),e===wi)s[5].setComponents(c+l,d+f,_+p,E+b).normalize();else if(e===da)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);let e=Kx.distanceTo(t.center);return xr.radius=.7071067811865476+e,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(gc.x=s.normal.x>0?t.max.x:t.min.x,gc.y=s.normal.y>0?t.max.y:t.min.y,gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},w0=new Pe,$c=class n{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];w0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $s),i[s].setFromProjectionMatrix(w0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $s),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var yo=class extends ns{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},qc=new D,Xc=new D,T0=new Pe,ao=new yr,_c=new Ws,Ef=new D,A0=new D,Yc=class extends zn{constructor(t=new Ye,e=new yo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)qc.fromBufferAttribute(e,s-1),Xc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=qc.distanceTo(Xc);t.setAttribute("lineDistance",new Me(i,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,t.ray.intersectsSphere(_c)===!1)return;T0.copy(s).invert(),ao.copy(t.ray).applyMatrix4(T0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=d,p=m-1;g<p;g+=c){let _=h.getX(g),v=h.getX(g+1),w=xc(this,t,ao,l,_,v,g);w&&e.push(w)}if(this.isLineLoop){let g=h.getX(m-1),p=h.getX(d),_=xc(this,t,ao,l,g,p,m-1);_&&e.push(_)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,p=m-1;g<p;g+=c){let _=xc(this,t,ao,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=xc(this,t,ao,l,m-1,d,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(qc.fromBufferAttribute(o,s),Xc.fromBufferAttribute(o,r),e.distanceSqToSegment(qc,Xc,Ef,A0)>i)return;Ef.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ef);if(!(c<t.near||c>t.far))return{distance:c,point:A0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var E0=new D,C0=new D,Zc=class extends Yc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)E0.fromBufferAttribute(e,s),C0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+E0.distanceTo(C0);t.setAttribute("lineDistance",new Me(i,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Mr=class extends ns{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},R0=new Pe,Ff=new yr,vc=new Ws,yc=new D,xa=class extends zn{constructor(t=new Ye,e=new Mr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;R0.copy(s).invert(),Ff.copy(t.ray).applyMatrix4(R0);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,g=d;m<g;m++){let p=c.getX(m);yc.fromBufferAttribute(u,p),I0(yc,p,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,g=d;m<g;m++)yc.fromBufferAttribute(u,m),I0(yc,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function I0(n,t,e,i,s,r,a){let o=Ff.distanceSqToPoint(n);if(o<e){let l=new D;Ff.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Mo=class extends Qn{constructor(t=[],e=Cs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},va=class extends Qn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var As=class extends Qn{constructor(t,e,i=Vi,s,r,a,o=an,l=an,c,h=ts,u=1){if(h!==ts&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ma(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},bo=class extends As{constructor(t,e=Vi,i=Cs,s,r,a=an,o=an,l,c=ts){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},So=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qs=class n extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function m(g,p,_,v,w,b,E,y,x,S,P){let R=b/x,N=E/S,G=b/2,O=E/2,H=y/2,W=x+1,j=S+1,q=0,at=0,J=new D;for(let ot=0;ot<j;ot++){let St=ot*N-O;for(let Nt=0;Nt<W;Nt++){let ie=Nt*R-G;J[g]=ie*v,J[p]=St*w,J[_]=H,c.push(J.x,J.y,J.z),J[g]=0,J[p]=0,J[_]=y>0?1:-1,h.push(J.x,J.y,J.z),u.push(Nt/x),u.push(1-ot/S),q+=1}}for(let ot=0;ot<S;ot++)for(let St=0;St<x;St++){let Nt=f+St+W*ot,ie=f+St+W*(ot+1),tt=f+(St+1)+W*(ot+1),Ct=f+(St+1)+W*ot;l.push(Nt,ie,Ct),l.push(ie,tt,Ct),at+=6}o.addGroup(d,at,P),d+=at,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gi=class n extends Ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Kn=class n extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,g=[],p=i/2,_=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(d,2));function v(){let b=new D,E=new D,y=0,x=(e-t)/i;for(let S=0;S<=r;S++){let P=[],R=S/r,N=R*(e-t)+t;for(let G=0;G<=s;G++){let O=G/s,H=O*l+o,W=Math.sin(H),j=Math.cos(H);E.x=N*W,E.y=-R*i+p,E.z=N*j,u.push(E.x,E.y,E.z),b.set(W,x,j).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-R),P.push(m++)}g.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=g[P][S],N=g[P+1][S],G=g[P+1][S+1],O=g[P][S+1];(t>0||P!==0)&&(h.push(R,N,O),y+=3),(e>0||P!==r-1)&&(h.push(N,G,O),y+=3)}c.addGroup(_,y,0),_+=y}function w(b){let E=m,y=new gt,x=new D,S=0,P=b===!0?t:e,R=b===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;let N=m;for(let G=0;G<=s;G++){let H=G/s*l+o,W=Math.cos(H),j=Math.sin(H);x.x=P*j,x.y=p*R,x.z=P*W,u.push(x.x,x.y,x.z),f.push(0,R,0),y.x=W*.5+.5,y.y=j*.5*R+.5,d.push(y.x,y.y),m++}for(let G=0;G<s;G++){let O=E+G,H=N+G;b===!0?h.push(H,H+1,O):h.push(H+1,H,O),S+=3}c.addGroup(_,S,b===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pi=class n extends Kn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wo=class n extends Ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new D,b=new D,E=new D;for(let y=0;y<e.length;y+=3)d(e[y+0],w),d(e[y+1],b),d(e[y+2],E),l(w,b,E,v)}function l(v,w,b,E){let y=E+1,x=[];for(let S=0;S<=y;S++){x[S]=[];let P=v.clone().lerp(b,S/y),R=w.clone().lerp(b,S/y),N=y-S;for(let G=0;G<=N;G++)G===0&&S===y?x[S][G]=P:x[S][G]=P.clone().lerp(R,G/N)}for(let S=0;S<y;S++)for(let P=0;P<2*(y-S)-1;P++){let R=Math.floor(P/2);P%2===0?(f(x[S][R+1]),f(x[S+1][R]),f(x[S][R])):(f(x[S][R+1]),f(x[S+1][R+1]),f(x[S+1][R]))}}function c(v){let w=new D;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(v),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let v=new D;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let b=p(v)/2/Math.PI+.5,E=_(v)/Math.PI+.5;a.push(b,1-E)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let w=a[v+0],b=a[v+2],E=a[v+4],y=Math.max(w,b,E),x=Math.min(w,b,E);y>.9&&x<.1&&(w<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,w){let b=v*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function m(){let v=new D,w=new D,b=new D,E=new D,y=new gt,x=new gt,S=new gt;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),y.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),E.copy(v).add(w).add(b).divideScalar(3);let N=p(E);g(y,R+0,v,N),g(x,R+2,w,N),g(S,R+4,b,N)}}function g(v,w,b,E){E<0&&v.x===1&&(a[w]=v.x-1),b.x===0&&b.z===0&&(a[w]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new Pe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends mi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jc=class extends ya{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vd(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var P0=new D,L0=new D,Cf=new vd,Rf=new vd,If=new vd,jc=class extends mi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(L0.subVectors(s[0],s[1]).add(s[0]),c=L0);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(P0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=P0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),Cf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,p),Rf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,p),If.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,p)}else this.curveType==="catmullrom"&&(Cf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Rf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),If.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Cf.calc(l),Rf.calc(l),If.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function D0(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function t1(n,t){let e=1-n;return e*e*t}function e1(n,t){return 2*(1-n)*n*t}function n1(n,t){return n*n*t}function lo(n,t,e,i){return t1(n,t)+e1(n,e)+n1(n,i)}function i1(n,t){let e=1-n;return e*e*e*t}function s1(n,t){let e=1-n;return 3*e*e*n*t}function r1(n,t){return 3*(1-n)*n*n*t}function a1(n,t){return n*n*n*t}function co(n,t,e,i,s){return i1(n,t)+s1(n,e)+r1(n,i)+a1(n,s)}var To=class extends mi{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(co(t,s.x,r.x,a.x,o.x),co(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qc=class extends mi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(co(t,s.x,r.x,a.x,o.x),co(t,s.y,r.y,a.y,o.y),co(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends mi{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends mi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends mi{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(lo(t,s.x,r.x,a.x),lo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},th=class extends mi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(lo(t,s.x,r.x,a.x),lo(t,s.y,r.y,a.y),lo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(D0(o,l.x,c.x,h.x,u.x),D0(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Of=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:jc,CubicBezierCurve:To,CubicBezierCurve3:Qc,EllipseCurve:ya,LineCurve:Ao,LineCurve3:Kc,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:th,SplineCurve:Co}),eh=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Of[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Of[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ro=class extends eh{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ao(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Eo(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new To(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Co(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ya(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},br=class extends Ro{constructor(t){super(t),this.uuid=Ca(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ro().fromJSON(s))}return this}};function o1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Im(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=f1(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Io(r,a,e,o,l,c,0),a}function Im(n,t,e,i,s){let r;if(s===S1(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=N0(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=N0(a/i|0,n[a],n[a+1],r);return r&&Ma(r,r.next)&&(Lo(r),r=r.next),r}function Sr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ma(e,e.next)||rn(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Io(n,t,e,i,s,r,a){if(!n)return;!a&&r&&_1(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?c1(n,i,s,r):l1(n)){t.push(l.i,n.i,c.i),Lo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=h1(Sr(n),t),Io(n,t,e,i,s,r,2)):a===2&&u1(n,t,e,i,s,r):Io(Sr(n),t,e,i,s,r,1);break}}}function l1(n){let t=n.prev,e=n,i=n.next;if(rn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&oo(s,o,r,l,a,c,m.x,m.y)&&rn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function c1(n,t,e,i){let s=n.prev,r=n,a=n.next;if(rn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),g=Math.max(o,l,c),p=Math.max(h,u,f),_=Bf(d,m,t,e,i),v=Bf(g,p,t,e,i),w=n.prevZ,b=n.nextZ;for(;w&&w.z>=_&&b&&b.z<=v;){if(w.x>=d&&w.x<=g&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&oo(o,h,l,u,c,f,w.x,w.y)&&rn(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=d&&b.x<=g&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&oo(o,h,l,u,c,f,b.x,b.y)&&rn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=_;){if(w.x>=d&&w.x<=g&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&oo(o,h,l,u,c,f,w.x,w.y)&&rn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=v;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&oo(o,h,l,u,c,f,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function h1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ma(i,s)&&Lm(i,e,e.next,s)&&Po(i,s)&&Po(s,i)&&(t.push(i.i,e.i,s.i),Lo(e),Lo(e.next),e=n=s),e=e.next}while(e!==n);return Sr(e)}function u1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y1(a,o)){let l=Dm(a,o);a=Sr(a,a.next),l=Sr(l,l.next),Io(a,t,e,i,s,r,0),Io(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function f1(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Im(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(v1(c))}s.sort(d1);for(let r=0;r<s.length;r++)e=p1(s[r],e);return e}function d1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function p1(n,t){let e=m1(n,t);if(!e)return t;let i=Dm(e,n);return Sr(i,i.next),Sr(e,e.next)}function m1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ma(n,e))return e;do{if(Ma(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Pm(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Po(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&g1(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function g1(n,t){return rn(n.prev,n,t.prev)<0&&rn(t.next,n,n.next)<0}function _1(n,t,e,i){let s=n;do s.z===0&&(s.z=Bf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,x1(s)}function x1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Bf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function v1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Pm(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function oo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Pm(n,t,e,i,s,r,a,o)}function y1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!M1(n,t)&&(Po(n,t)&&Po(t,n)&&b1(n,t)&&(rn(n.prev,n,t.prev)||rn(n,t.prev,t))||Ma(n,t)&&rn(n.prev,n,n.next)>0&&rn(t.prev,t,t.next)>0)}function rn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ma(n,t){return n.x===t.x&&n.y===t.y}function Lm(n,t,e,i){let s=bc(rn(n,t,e)),r=bc(rn(n,t,i)),a=bc(rn(e,i,n)),o=bc(rn(e,i,t));return!!(s!==r&&a!==o||s===0&&Mc(n,e,t)||r===0&&Mc(n,i,t)||a===0&&Mc(e,n,i)||o===0&&Mc(e,t,i))}function Mc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function bc(n){return n>0?1:n<0?-1:0}function M1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Po(n,t){return rn(n.prev,n,n.next)<0?rn(n,t,n.next)>=0&&rn(n,n.prev,t)>=0:rn(n,t,n.prev)<0||rn(n,n.next,t)<0}function b1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Dm(n,t){let e=kf(n.i,n.x,n.y),i=kf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function N0(n,t,e,i){let s=kf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var zf=class{static triangulate(t,e,i=2){return o1(t,e,i)}},vr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];U0(t),F0(i,t);let a=t.length;e.forEach(U0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,F0(i,e[l]);let o=zf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function U0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function F0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ba=class n extends Ye{constructor(t=new br([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:w1,w,b=!1,E,y,x,S;if(_){w=_.getSpacedPoints(h),b=!0,f=!1;let rt=_.isCatmullRomCurve3?_.closed:!1;E=_.computeFrenetFrames(h,rt),y=new D,x=new D,S=new D}f||(p=0,d=0,m=0,g=0);let P=o.extractPoints(c),R=P.shape,N=P.holes;!vr.isClockWise(R)&&(R=R.reverse());for(let rt=0,vt=N.length;rt<vt;rt++){let mt=N[rt];vr.isClockWise(mt)&&(N[rt]=mt.reverse())}function O(rt){let mt=10000000000000001e-36,Ot=rt[0];for(let wt=1;wt<=rt.length;wt++){let oe=wt%rt.length,$t=rt[oe],ge=$t.x-Ot.x,be=$t.y-Ot.y,Ie=ge*ge+be*be,B=Math.max(Math.abs($t.x),Math.abs($t.y),Math.abs(Ot.x),Math.abs(Ot.y)),ln=mt*B*B;if(Ie<=ln){rt.splice(oe,1),wt--;continue}Ot=$t}}O(R),N.forEach(O);let H=N.length,W=R;for(let rt=0;rt<H;rt++){let vt=N[rt];R=R.concat(vt)}function j(rt,vt,mt){return vt||te("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(vt,mt)}let q=R.length;function at(rt,vt,mt){let Ot,wt,oe,$t=rt.x-vt.x,ge=rt.y-vt.y,be=mt.x-rt.x,Ie=mt.y-rt.y,B=$t*$t+ge*ge,ln=$t*Ie-ge*be;if(Math.abs(ln)>Number.EPSILON){let _e=Math.sqrt(B),Be=Math.sqrt(be*be+Ie*Ie),yt=vt.x-ge/_e,en=vt.y+$t/_e,Qt=mt.x-Ie/Be,se=mt.y+be/Be,I=((Qt-yt)*Ie-(se-en)*be)/($t*Ie-ge*be);Ot=yt+$t*I-rt.x,wt=en+ge*I-rt.y;let T=Ot*Ot+wt*wt;if(T<=2)return new gt(Ot,wt);oe=Math.sqrt(T/2)}else{let _e=!1;$t>Number.EPSILON?be>Number.EPSILON&&(_e=!0):$t<-Number.EPSILON?be<-Number.EPSILON&&(_e=!0):Math.sign(ge)===Math.sign(Ie)&&(_e=!0),_e?(Ot=-ge,wt=$t,oe=Math.sqrt(B)):(Ot=$t,wt=ge,oe=Math.sqrt(B/2))}return new gt(Ot/oe,wt/oe)}let J=[];for(let rt=0,vt=W.length,mt=vt-1,Ot=rt+1;rt<vt;rt++,mt++,Ot++)mt===vt&&(mt=0),Ot===vt&&(Ot=0),J[rt]=at(W[rt],W[mt],W[Ot]);let ot=[],St,Nt=J.concat();for(let rt=0,vt=H;rt<vt;rt++){let mt=N[rt];St=[];for(let Ot=0,wt=mt.length,oe=wt-1,$t=Ot+1;Ot<wt;Ot++,oe++,$t++)oe===wt&&(oe=0),$t===wt&&($t=0),St[Ot]=at(mt[Ot],mt[oe],mt[$t]);ot.push(St),Nt=Nt.concat(St)}let ie;if(p===0)ie=vr.triangulateShape(W,N);else{let rt=[],vt=[];for(let mt=0;mt<p;mt++){let Ot=mt/p,wt=d*Math.cos(Ot*Math.PI/2),oe=m*Math.sin(Ot*Math.PI/2)+g;for(let $t=0,ge=W.length;$t<ge;$t++){let be=j(W[$t],J[$t],oe);Zt(be.x,be.y,-wt),Ot===0&&rt.push(be)}for(let $t=0,ge=H;$t<ge;$t++){let be=N[$t];St=ot[$t];let Ie=[];for(let B=0,ln=be.length;B<ln;B++){let _e=j(be[B],St[B],oe);Zt(_e.x,_e.y,-wt),Ot===0&&Ie.push(_e)}Ot===0&&vt.push(Ie)}}ie=vr.triangulateShape(rt,vt)}let tt=ie.length,Ct=m+g;for(let rt=0;rt<q;rt++){let vt=f?j(R[rt],Nt[rt],Ct):R[rt];b?(x.copy(E.normals[0]).multiplyScalar(vt.x),y.copy(E.binormals[0]).multiplyScalar(vt.y),S.copy(w[0]).add(x).add(y),Zt(S.x,S.y,S.z)):Zt(vt.x,vt.y,0)}for(let rt=1;rt<=h;rt++)for(let vt=0;vt<q;vt++){let mt=f?j(R[vt],Nt[vt],Ct):R[vt];b?(x.copy(E.normals[rt]).multiplyScalar(mt.x),y.copy(E.binormals[rt]).multiplyScalar(mt.y),S.copy(w[rt]).add(x).add(y),Zt(S.x,S.y,S.z)):Zt(mt.x,mt.y,u/h*rt)}for(let rt=p-1;rt>=0;rt--){let vt=rt/p,mt=d*Math.cos(vt*Math.PI/2),Ot=m*Math.sin(vt*Math.PI/2)+g;for(let wt=0,oe=W.length;wt<oe;wt++){let $t=j(W[wt],J[wt],Ot);Zt($t.x,$t.y,u+mt)}for(let wt=0,oe=N.length;wt<oe;wt++){let $t=N[wt];St=ot[wt];for(let ge=0,be=$t.length;ge<be;ge++){let Ie=j($t[ge],St[ge],Ot);b?Zt(Ie.x,Ie.y+w[h-1].y,w[h-1].x+mt):Zt(Ie.x,Ie.y,u+mt)}}}Bt(),qt();function Bt(){let rt=s.length/3;if(f){let vt=0,mt=q*vt;for(let Ot=0;Ot<tt;Ot++){let wt=ie[Ot];He(wt[2]+mt,wt[1]+mt,wt[0]+mt)}vt=h+p*2,mt=q*vt;for(let Ot=0;Ot<tt;Ot++){let wt=ie[Ot];He(wt[0]+mt,wt[1]+mt,wt[2]+mt)}}else{for(let vt=0;vt<tt;vt++){let mt=ie[vt];He(mt[2],mt[1],mt[0])}for(let vt=0;vt<tt;vt++){let mt=ie[vt];He(mt[0]+q*h,mt[1]+q*h,mt[2]+q*h)}}i.addGroup(rt,s.length/3-rt,0)}function qt(){let rt=s.length/3,vt=0;Rt(W,vt),vt+=W.length;for(let mt=0,Ot=N.length;mt<Ot;mt++){let wt=N[mt];Rt(wt,vt),vt+=wt.length}i.addGroup(rt,s.length/3-rt,1)}function Rt(rt,vt){let mt=rt.length;for(;--mt>=0;){let Ot=mt,wt=mt-1;wt<0&&(wt=rt.length-1);for(let oe=0,$t=h+p*2;oe<$t;oe++){let ge=q*oe,be=q*(oe+1),Ie=vt+Ot+ge,B=vt+wt+ge,ln=vt+wt+be,_e=vt+Ot+be;jt(Ie,B,ln,_e)}}}function Zt(rt,vt,mt){l.push(rt),l.push(vt),l.push(mt)}function He(rt,vt,mt){de(rt),de(vt),de(mt);let Ot=s.length/3,wt=v.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);Ce(wt[0]),Ce(wt[1]),Ce(wt[2])}function jt(rt,vt,mt,Ot){de(rt),de(vt),de(Ot),de(vt),de(mt),de(Ot);let wt=s.length/3,oe=v.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);Ce(oe[0]),Ce(oe[1]),Ce(oe[3]),Ce(oe[1]),Ce(oe[2]),Ce(oe[3])}function de(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function Ce(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return T1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Of[s.type]().fromJSON(s)),new n(i,t.options)}},w1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],g=t[r*3],p=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-u),new gt(f,1-m),new gt(g,1-_)]:[new gt(o,1-l),new gt(h,1-u),new gt(d,1-m),new gt(p,1-_)]}};function T1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Do=class n extends wo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var No=class n extends wo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Uo=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],g=[],p=[];for(let _=0;_<h;_++){let v=_*f-a;for(let w=0;w<c;w++){let b=w*u-r;m.push(b,-v,0),g.push(0,0,1),p.push(w/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let w=v+c*_,b=v+c*(_+1),E=v+1+c*(_+1),y=v+1+c*_;d.push(w,b,y),d.push(b,E,y)}this.setIndex(d),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Es=class n extends Ye{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new D,m=new gt;for(let g=0;g<=s;g++){for(let p=0;p<=i;p++){let _=r+p/i*a;d.x=u*Math.cos(_),d.y=u*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let g=0;g<s;g++){let p=g*(i+1);for(let _=0;_<i;_++){let v=_+p,w=v,b=v+i+1,E=v+i+2,y=v+1;o.push(w,b,y),o.push(b,E,y)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wr=class n extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],m=[],g=[],p=[];for(let _=0;_<=i;_++){let v=[],w=_/i,b=a+w*o,E=t*Math.cos(b),y=Math.sqrt(t*t-E*E),x=0;_===0&&a===0?x=.5/e:_===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,R=s+P*r;u.x=-y*Math.cos(R),u.y=E,u.z=y*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),p.push(P+x,1-w),v.push(c++)}h.push(v)}for(let _=0;_<i;_++)for(let v=0;v<e;v++){let w=h[_][v+1],b=h[_][v],E=h[_+1][v],y=h[_+1][v+1];(_!==0||a>0)&&d.push(w,b,y),(_!==i-1||l<Math.PI)&&d.push(b,E,y)}this.setIndex(d),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ii=class n extends Ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,m=new D;for(let g=0;g<=i;g++){let p=a+g/i*o;for(let _=0;_<=s;_++){let v=_/s*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(_/s),u.push(g/i)}}for(let g=1;g<=i;g++)for(let p=1;p<=s;p++){let _=(s+1)*g+p-1,v=(s+1)*(g-1)+p-1,w=(s+1)*(g-1)+p,b=(s+1)*g+p;l.push(_,v,b),l.push(v,w,b)}this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(O0(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(O0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Vn(n){let t={};for(let e=0;e<n.length;e++){let i=Lr(n[e]);for(let s in i)t[s]=i[s]}return t}function O0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function A1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var Nm={clone:Lr,merge:Vn},E1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,is=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=A1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nh=class extends is{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xs=class extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ih=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sh=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function la(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rh=class extends Ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Df,endingEnd:Df}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nf:r=t,o=2*e-i;break;case Uf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nf:a=t,l=2*i-e;break;case Uf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),g=m*m,p=g*m,_=-f*p+2*f*g-f*m,v=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*m+1,w=(-1-d)*p+(1.5+d)*g+.5*m,b=d*p-d*g;for(let E=0;E!==o;++E)r[E]=_*a[h+E]+v*a[c+E]+w*a[l+E]+b*a[u+E];return r}},ah=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},oh=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lh=class extends Ys{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),g=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let g=a[c+m],p=a[l+m],_=d*f+m*2,v=u[_],w=u[_+1],b=t*f+m*2,E=h[b],y=h[b+1],x=I1(i,e,v,E,s);r[m]=Um(x,g,w,y,p)}return r}};function Um(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function R1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function I1(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Um(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=R1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=la(e,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:la(t.times,Array),values:la(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sc(t.settings)&&(i.settings={inTangents:la(t.settings.inTangents,Array),outTangents:la(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ho:e=this.InterpolantFactoryMethodDiscrete;break;case kc:e=this.InterpolantFactoryMethodLinear;break;case Cc:e=this.InterpolantFactoryMethodSmooth;break;case Lf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ee("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Cc;case this.InterpolantFactoryMethodBezier:return Lf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sc(this.settings)&&(B0(this.settings.inTangents,t),B0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sc(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Px(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let g=e[u+m];if(g!==e[f+m]||g!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function B0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function k0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=kc;var Zs=class extends gi{constructor(t,e,i){super(t,e,i)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=ho;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}};ch.prototype.ValueTypeName="color";var hh=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}};hh.prototype.ValueTypeName="number";var uh=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fo=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new uh(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends gi{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=ho;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}};fh.prototype.ValueTypeName="vector";var dh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fm=new dh,ph=class{constructor(t){this.manager=t!==void 0?t:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oo=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Tr=class extends Oo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pf=new Pe,z0=new D,G0=new D,mh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;z0.setFromMatrixPosition(t.matrixWorld),e.position.copy(z0),G0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(G0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Pf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===da||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Pf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wc=new D,Tc=new Pn,ji=new D,Bo=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wc,Tc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(wc,Tc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hs=new D,V0=new gt,H0=new gt,kn=class extends Bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zc*2*Math.atan(Math.tan(sf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,V0,H0),e.subVectors(H0,V0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ko=class extends Bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gf=class extends mh{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends Oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Gf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ca=-90,ha=1,Sa=class extends zn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(ca,ha,t,e);s.layers=this.layers,this.add(s);let r=new kn(ca,ha,t,e);r.layers=this.layers,this.add(r);let a=new kn(ca,ha,t,e);a.layers=this.layers,this.add(a);let o=new kn(ca,ha,t,e);o.layers=this.layers,this.add(o);let l=new kn(ca,ha,t,e);l.layers=this.layers,this.add(l);let c=new kn(ca,ha,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},gh=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Md="\\[\\]\\.:\\/",P1=new RegExp("["+Md+"]","g"),bd="[^"+Md+"]",L1="[^"+Md.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",bd),N1=/(WCOD+)?/.source.replace("WCOD",L1),U1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bd),F1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bd),O1=new RegExp("^"+D1+N1+U1+F1+"$"),B1=["material","materials","bones","map"],Ac=["__proto__","constructor","prototype"],Vf=class{constructor(t,e,i){let s=i||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P1,"")}static parseTrackName(t){let e=O1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);B1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ac.includes(i)||Ac.includes(e.objectIndex)||Ac.includes(s)||Ac.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Vf;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zw=new Float32Array(1);var W0=new Pe,zo=class{constructor(t,e,i=0,s=1/0){this.ray=new yr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return W0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(W0),this}intersectObject(t,e=!0,i=[]){return Hf(t,this,i,e),i.sort($0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Hf(t[s],this,i,e);return i.sort($0),i}};function $0(n,t){return n.distance-t.distance}function Hf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Hf(r[a],t,e,!0)}}var Cd=class Cd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Cd.prototype.isMatrix2=!0;var Wf=Cd;var Ec=new Ts,Go=class extends Zc{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Ye;r.setIndex(new _n(i,1)),r.setAttribute("position",new _n(s,3)),super(r,new yo({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ec.setFromObject(this.object),Ec.isEmpty())return;let t=Ec.min,e=Ec.max,i=this.geometry.attributes.position,s=i.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Sd(n,t,e,i){let s=k1(i);switch(e){case hd:return n*t;case fd:return n*t/s.components*s.byteLength;case bh:return n*t/s.components*s.byteLength;case Ks:return n*t*2/s.components*s.byteLength;case Sh:return n*t*2/s.components*s.byteLength;case ud:return n*t*3/s.components*s.byteLength;case Wi:return n*t*4/s.components*s.byteLength;case wh:return n*t*4/s.components*s.byteLength;case Wo:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ah:case Ch:return Math.max(n,16)*Math.max(t,8)/4;case Th:case Eh:return Math.max(n,8)*Math.max(t,8)/2;case Rh:case Ih:case Lh:case Dh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ph:case Yo:case Nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Oh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case kh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $h:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zh:case Jh:case jh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Qh:case Kh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zo:case tu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k1(n){switch(n){case ri:case ad:return{byteLength:1,components:1};case Ea:case od:case Hi:return{byteLength:2,components:1};case yh:case Mh:return{byteLength:2,components:4};case Vi:case vh:case Ti:return{byteLength:4,components:1};case ld:case cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sg(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function G1(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let g=f[d],p=f[m];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let p=f[m];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var V1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H1=`#ifdef USE_ALPHAHASH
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
#endif`,W1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y1=`#ifdef USE_AOMAP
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
#endif`,Z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J1=`#ifdef USE_BATCHING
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
#endif`,j1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ev=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uv=`#define PI 3.141592653589793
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
} // validated`,fv=`vec3 transformedNormal = objectNormal;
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
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_v="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cv=`#ifdef USE_GRADIENTMAP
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
}`,Rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dv=`#ifdef USE_ANISOTROPY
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
#endif`,Nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bv=`PhysicalMaterial material;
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
#endif`,kv=`uniform sampler2D dfgLUT;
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
}`,zv=`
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jv=`#if defined( USE_POINTS_UV )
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
#endif`,Qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ey=`#if defined( USE_MORPHCOLORS )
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
#endif`,ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`#ifdef USE_MORPHTARGETS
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
#endif`,sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hy=`#ifdef USE_NORMALMAP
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
#endif`,uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,my=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,My=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,by=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ay=`float getShadowMask() {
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
}`,Ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Py=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uy=`#ifdef USE_TRANSMISSION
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
#endif`,Fy=`#ifdef USE_TRANSMISSION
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vy=`uniform sampler2D t2D;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform float backgroundBlurriness;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`#include <common>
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
}`,Yy=`#if DEPTH_PACKING == 3200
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
}`,Zy=`#define DISTANCE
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
}`,Jy=`#define DISTANCE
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`uniform float scale;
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
}`,tM=`uniform vec3 diffuse;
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
}`,eM=`#include <common>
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#define LAMBERT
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
}`,sM=`#define LAMBERT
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
}`,rM=`#define MATCAP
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
}`,aM=`#define MATCAP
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
}`,oM=`#define NORMAL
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
}`,lM=`#define NORMAL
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
}`,cM=`#define PHONG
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
}`,hM=`#define PHONG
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
}`,uM=`#define STANDARD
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
}`,fM=`#define STANDARD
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
}`,dM=`#define TOON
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
}`,pM=`#define TOON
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
}`,mM=`uniform float size;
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
}`,gM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,xM=`uniform vec3 color;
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
}`,vM=`uniform float rotation;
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
}`,yM=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:V1,alphahash_pars_fragment:H1,alphamap_fragment:W1,alphamap_pars_fragment:$1,alphatest_fragment:q1,alphatest_pars_fragment:X1,aomap_fragment:Y1,aomap_pars_fragment:Z1,batching_pars_vertex:J1,batching_vertex:j1,begin_vertex:Q1,beginnormal_vertex:K1,bsdfs:tv,iridescence_fragment:ev,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:rv,clipping_planes_vertex:av,color_fragment:ov,color_pars_fragment:lv,color_pars_vertex:cv,color_vertex:hv,common:uv,defaultnormal_vertex:fv,displacementmap_pars_vertex:dv,displacementmap_vertex:pv,emissivemap_fragment:mv,emissivemap_pars_fragment:gv,colorspace_fragment:_v,colorspace_pars_fragment:xv,envmap_fragment:vv,envmap_common_pars_fragment:yv,envmap_pars_fragment:Mv,envmap_pars_vertex:bv,envmap_physical_pars_fragment:Dv,envmap_vertex:Sv,fog_vertex:wv,fog_pars_vertex:Tv,fog_fragment:Av,fog_pars_fragment:Ev,gradientmap_pars_fragment:Cv,lightmap_pars_fragment:Rv,lights_lambert_fragment:Iv,lights_lambert_pars_fragment:Pv,lights_pars_begin:Lv,lights_toon_fragment:Nv,lights_toon_pars_fragment:Uv,lights_phong_fragment:Fv,lights_phong_pars_fragment:Ov,lights_physical_fragment:Bv,lights_physical_pars_fragment:kv,lights_fragment_begin:zv,lights_fragment_maps:Gv,lights_fragment_end:Vv,lightprobes_pars_fragment:Hv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:$v,logdepthbuf_pars_vertex:qv,logdepthbuf_vertex:Xv,map_fragment:Yv,map_pars_fragment:Zv,map_particle_fragment:Jv,map_particle_pars_fragment:jv,metalnessmap_fragment:Qv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:ty,morphcolor_vertex:ey,morphnormal_vertex:ny,morphtarget_pars_vertex:iy,morphtarget_vertex:sy,normal_fragment_begin:ry,normal_fragment_maps:ay,normal_pars_fragment:oy,normal_pars_vertex:ly,normal_vertex:cy,normalmap_pars_fragment:hy,clearcoat_normal_fragment_begin:uy,clearcoat_normal_fragment_maps:fy,clearcoat_pars_fragment:dy,iridescence_pars_fragment:py,opaque_fragment:my,packing:gy,premultiplied_alpha_fragment:_y,project_vertex:xy,dithering_fragment:vy,dithering_pars_fragment:yy,roughnessmap_fragment:My,roughnessmap_pars_fragment:by,shadowmap_pars_fragment:Sy,shadowmap_pars_vertex:wy,shadowmap_vertex:Ty,shadowmask_pars_fragment:Ay,skinbase_vertex:Ey,skinning_pars_vertex:Cy,skinning_vertex:Ry,skinnormal_vertex:Iy,specularmap_fragment:Py,specularmap_pars_fragment:Ly,tonemapping_fragment:Dy,tonemapping_pars_fragment:Ny,transmission_fragment:Uy,transmission_pars_fragment:Fy,uv_pars_fragment:Oy,uv_pars_vertex:By,uv_vertex:ky,worldpos_vertex:zy,background_vert:Gy,background_frag:Vy,backgroundCube_vert:Hy,backgroundCube_frag:Wy,cube_vert:$y,cube_frag:qy,depth_vert:Xy,depth_frag:Yy,distance_vert:Zy,distance_frag:Jy,equirect_vert:jy,equirect_frag:Qy,linedashed_vert:Ky,linedashed_frag:tM,meshbasic_vert:eM,meshbasic_frag:nM,meshlambert_vert:iM,meshlambert_frag:sM,meshmatcap_vert:rM,meshmatcap_frag:aM,meshnormal_vert:oM,meshnormal_frag:lM,meshphong_vert:cM,meshphong_frag:hM,meshphysical_vert:uM,meshphysical_frag:fM,meshtoon_vert:dM,meshtoon_frag:pM,points_vert:mM,points_frag:gM,shadow_vert:_M,shadow_frag:xM,sprite_vert:vM,sprite_frag:yM},Qo=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Mo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qs(5,5,5),r=new is({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Cr});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===Ir&&(e.minFilter=jn),new Sa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ru=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new Le(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Cs||t.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Om(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function au(n,t,e){return new Qo(n,{minFilter:Ir,generateMipmaps:t,type:Hi,colorSpace:uo,depthBuffer:e})}function Ia(n,t,e){return new is({name:n,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:ti,blending:Cr,depthTest:!1,depthWrite:!1})}function Om(n){return Ia(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bm(n){return Ia(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var MM=256,km=256,bM=512,Pd=class{constructor(t){this._cubeMapGenerator=new ru(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nu(6/r),16),MM),o=Math.min(2*a,km),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=au(a,!1,!1),i.texture.minFilter=jn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=SM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Cs||t.mapping===Qs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nu(s),km),bM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=au(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function SM(){return Ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},os={basic:{uniforms:Vn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Vn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Vn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Vn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Vn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ue(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Vn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Vn([Dt.points,Dt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Vn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Vn([Dt.common,Dt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Vn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Vn([Dt.sprite,Dt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:Vn([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:Vn([Dt.lights,Dt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};os.physical={uniforms:Vn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var iu={r:0,b:0,g:0},wM=new Pe,rg=new re;rg.set(-1,0,0,0,1,0,0,0,1);function TM(n,t,e,i,s,r){let a=new ue(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function g(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Cs||x===Qs||x===Vo||x===Ho)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(E):y=t.get(y)}return y}function p(E){let y=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==S){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Pd(n)),x.renderTarget=m.fromTexture(y,S,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function _(E){let y=!1,x=g(E);x===null?w(a,o):x&&x.isColor&&(w(x,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,y){let x=g(y);x&&x.isCubeTexture?(c===void 0&&(c=new Le(new qs(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:Lr(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wM.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rg),c.material.toneMapped=Re.getTransfer(x.colorSpace)!==ke,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Le(new Uo(2,2),new is({name:"BackgroundMaterial",uniforms:Lr(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Re.getTransfer(x.colorSpace)!==ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,y){E.getRGB(iu,yd(n)),e.buffers.color.setClear(iu.r,iu.g,iu.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),o=y,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:_,addToRenderList:v,dispose:b}}function AM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(N,G,O,H,W){let j=!1,q=u(N,H,O,G);r!==q&&(r=q,c(r.object)),j=d(N,H,O,W),j&&m(N,H,O,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,b(N,G,O,H),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,G,O,H){let W=H.wireframe===!0,j=i[G.id];j===void 0&&(j={},i[G.id]=j);let q=N.isInstancedMesh===!0?N.id:0,at=j[q];at===void 0&&(at={},j[q]=at);let J=at[O.id];J===void 0&&(J={},at[O.id]=J);let ot=J[W];return ot===void 0&&(ot=f(l()),J[W]=ot),ot}function f(N){let G=[],O=[],H=[];for(let W=0;W<e;W++)G[W]=0,O[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:H,object:N,attributes:{},index:null}}function d(N,G,O,H){let W=r.attributes,j=G.attributes,q=0,at=O.getAttributes();for(let J in at)if(at[J].location>=0){let St=W[J],Nt=j[J];if(Nt===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Nt=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Nt=N.instanceColor)),St===void 0||St.attribute!==Nt||Nt&&St.data!==Nt.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function m(N,G,O,H){let W={},j=G.attributes,q=0,at=O.getAttributes();for(let J in at)if(at[J].location>=0){let St=j[J];St===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(St=N.instanceColor));let Nt={};Nt.attribute=St,St&&St.data&&(Nt.data=St.data),W[J]=Nt,q++}r.attributes=W,r.attributesNum=q,r.index=H}function g(){let N=r.newAttributes;for(let G=0,O=N.length;G<O;G++)N[G]=0}function p(N){_(N,0)}function _(N,G){let O=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;O[N]=1,H[N]===0&&(n.enableVertexAttribArray(N),H[N]=1),W[N]!==G&&(n.vertexAttribDivisor(N,G),W[N]=G)}function v(){let N=r.newAttributes,G=r.enabledAttributes;for(let O=0,H=G.length;O<H;O++)G[O]!==N[O]&&(n.disableVertexAttribArray(O),G[O]=0)}function w(N,G,O,H,W,j,q){q===!0?n.vertexAttribIPointer(N,G,O,W,j):n.vertexAttribPointer(N,G,O,H,W,j)}function b(N,G,O,H){g();let W=H.attributes,j=O.getAttributes(),q=G.defaultAttributeValues;for(let at in j){let J=j[at];if(J.location>=0){let ot=W[at];if(ot===void 0&&(at==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),at==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor)),ot!==void 0){let St=ot.normalized,Nt=ot.itemSize,ie=t.get(ot);if(ie===void 0)continue;let tt=ie.buffer,Ct=ie.type,Bt=ie.bytesPerElement,qt=Ct===n.INT||Ct===n.UNSIGNED_INT||ot.gpuType===vh;if(ot.isInterleavedBufferAttribute){let Rt=ot.data,Zt=Rt.isInterleavedBuffer===!0?Rt.stride:Rt.itemSize,He=ot.offset;if(Rt.isInstancedInterleavedBuffer||Rt.isInstancedBufferAttribute){for(let jt=0;jt<J.locationSize;jt++)_(J.location+jt,Rt.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let jt=0;jt<J.locationSize;jt++)p(J.location+jt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let jt=0;jt<J.locationSize;jt++)w(J.location+jt,Nt/J.locationSize,Ct,St,Zt*Bt,(He+Nt/J.locationSize*jt)*Bt,qt)}else{if(ot.isInstancedBufferAttribute){for(let Rt=0;Rt<J.locationSize;Rt++)_(J.location+Rt,ot.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Rt=0;Rt<J.locationSize;Rt++)p(J.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Rt=0;Rt<J.locationSize;Rt++)w(J.location+Rt,Nt/J.locationSize,Ct,St,Nt*Bt,Nt/J.locationSize*Rt*Bt,qt)}}else if(q!==void 0){let St=q[at];if(St!==void 0)switch(St.length){case 2:n.vertexAttrib2fv(J.location,St);break;case 3:n.vertexAttrib3fv(J.location,St);break;case 4:n.vertexAttrib4fv(J.location,St);break;default:n.vertexAttrib1fv(J.location,St)}}}}v()}function E(){P();for(let N in i){let G=i[N];for(let O in G){let H=G[O];for(let W in H){let j=H[W];for(let q in j)h(j[q].object),delete j[q];delete H[W]}}delete i[N]}}function y(N){if(i[N.id]===void 0)return;let G=i[N.id];for(let O in G){let H=G[O];for(let W in H){let j=H[W];for(let q in j)h(j[q].object),delete j[q];delete H[W]}}delete i[N.id]}function x(N){for(let G in i){let O=i[G];for(let H in O){let W=O[H];if(W[N.id]===void 0)continue;let j=W[N.id];for(let q in j)h(j[q].object),delete j[q];delete W[N.id]}}}function S(N){for(let G in i){let O=i[G],H=N.isInstancedMesh===!0?N.id:0,W=O[H];if(W!==void 0){for(let j in W){let q=W[j];for(let at in q)h(q[at].object),delete q[at];delete W[j]}delete O[H],Object.keys(O).length===0&&delete i[G]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function EM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function CM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Wi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Ti&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:E,samples:y}}function RM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Jn,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,_=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,w=v*4,b=_.clippingState||null;l.value=b,b=h(m,f,w,d);for(let E=0;E!==w;++E)b[E]=e[E];_.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let _=d+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<_)&&(p=new Float32Array(_));for(let w=0,b=d;w!==g;++w,b+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var zm=256,IM=3,PM=20,ag=256,og=16,LM=3,DM=new D,NM=new ue,ou=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ru(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=DM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(NM));let p=new Sa(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zm,nu(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===Qs?this._setSize(t.image.length===0?zm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=au(t,!1,!1),i=Math.log2(t)-IM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=au(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=UM(),this._integrationMaterial=FM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/og);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-LM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ag*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=OM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function UM(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ag}u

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
	`)}function FM(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:og}},`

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
	`)}function OM(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${PM}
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
	`)}function BM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Vo||d===Ho)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let g=new Qo(m.height);return g.fromEquirectangularTexture(n,f),t.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Vo||d===Ho,g=d===Cs||d===Qs;if(m||g){let p=e.get(f),_=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new ou(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new ou(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Vo?f.mapping=Cs:d===Ho&&(f.mapping=Qs),f}function l(f){let d=0,m=6;for(let g=0;g<m;g++)f[g]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function kM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ki("WebGLRenderer: "+i+" extension not supported."),s}}}function zM(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(m){let g=m.attributes;for(let p in g)t.update(g[p],n.ARRAY_BUFFER)}function u(m){let g=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let v=g!==null?g.count:p.count-1,w=p.count>=65535?vo:xo,b=new w(Math.ceil(v/3)*6,1),E=b.array;if(g!==null){let x=g.array;_=g.version;for(let S=0,P=0;S<v;S+=3){let R=x[S+0],N=x[S+1],G=x[S+2];E[P++]=R,E[P++]=N,E[P++]=N,E[P++]=G,E[P++]=G,E[P++]=R}}else{_=p.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,R=x+1,N=x+2;E[S++]=P,E[S++]=R,E[S++]=R,E[S++]=N,E[S++]=N,E[S++]=P}}b.version=_;let y=r.get(m);y&&t.remove(y),r.set(m,b)}function f(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function GM(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];e.update(g,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function VM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function HM(n,t,e){let i=new WeakMap,s=new Xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),g===!0&&(w=3);let b=o.attributes.position.count*w,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*E*4*u),x=new mo(y,b,E,u);x.type=Ti,x.needsUpdate=!0;let S=w*4;for(let R=0;R<u;R++){let N=p[R],G=_[R],O=v[R],H=b*E*4*R;for(let W=0;W<N.count;W++){let j=W*S;d===!0&&(s.fromBufferAttribute(N,W),y[H+j+0]=s.x,y[H+j+1]=s.y,y[H+j+2]=s.z,y[H+j+3]=0),m===!0&&(s.fromBufferAttribute(G,W),y[H+j+4]=s.x,y[H+j+5]=s.y,y[H+j+6]=s.z,y[H+j+7]=0),g===!0&&(s.fromBufferAttribute(O,W),y[H+j+8]=s.x,y[H+j+9]=s.y,y[H+j+10]=s.z,y[H+j+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new gt(b,E)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function WM(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var $M={[Qf]:"LINEAR_TONE_MAPPING",[Kf]:"REINHARD_TONE_MAPPING",[td]:"CINEON_TONE_MAPPING",[ed]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[Aa]:"NEUTRAL_TONE_MAPPING",[nd]:"CUSTOM_TONE_MAPPING"};function qM(n,t,e,i,s,r){let a=new fi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ye;h.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Me([0,2,0,0,2,0],2));let u=new nh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Le(h,u),d=new ko(-1,1,1,-1,0,1),m=null,g=null,p=!1,_,v=null,w=[],b=!1,E=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let S=0;S<w.length;S++){let P=w[S];P.setSize&&P.setSize(y,x)}},this.setEffects=function(y){w=y,b=w.length>0&&w[0].isRenderPass===!0;let x=a.width,S=a.height;w.length>0&&o===null&&(o=new fi(x,S,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new fi(x,S,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new As(x,S),r===!0&&(c.format=rs,c.type=Pr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(x,S),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,x){if(p||y.toneMapping===ss&&w.length===0)return!1;if(v=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return b===!1&&y.setRenderTarget(a),_=y.toneMapping,y.toneMapping=ss,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=_,p=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let P=a,R=o;for(let N=0;N<w.length;N++){let G=w[N];G.enabled!==!1&&(G.render(y,R,P,S),G.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(m!==y.outputColorSpace||g!==y.toneMapping){m=y.outputColorSpace,g=y.toneMapping,u.defines={},Re.getTransfer(m)===ke&&(u.defines.SRGB_TRANSFER="");let N=$M[g];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(v),y.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var lg=new Qn,cg=new As(1,1),hg=new bo(1),ug=new mo,fg=new Hc,dg=new Mo,Gm=[],Vm=[],Hm=new Float32Array(16),Wm=new Float32Array(9),$m=new Float32Array(4);function Pa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gm[s];if(r===void 0&&(r=new Float32Array(s),Gm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function lu(n,t){let e=Vm[t];e===void 0&&(e=new Int32Array(t),Vm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function XM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function YM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2fv(this.addr,t),Mn(e,t)}}function ZM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;n.uniform3fv(this.addr,t),Mn(e,t)}}function JM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4fv(this.addr,t),Mn(e,t)}}function jM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,i))return;$m.set(i),n.uniformMatrix2fv(this.addr,!1,$m),Mn(e,i)}}function QM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,i))return;Wm.set(i),n.uniformMatrix3fv(this.addr,!1,Wm),Mn(e,i)}}function KM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,i))return;Hm.set(i),n.uniformMatrix4fv(this.addr,!1,Hm),Mn(e,i)}}function tb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2iv(this.addr,t),Mn(e,t)}}function nb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3iv(this.addr,t),Mn(e,t)}}function ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4iv(this.addr,t),Mn(e,t)}}function sb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2uiv(this.addr,t),Mn(e,t)}}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3uiv(this.addr,t),Mn(e,t)}}function ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4uiv(this.addr,t),Mn(e,t)}}function cu(n){return n.version===0&&(n.compareFunction=md,n.needsUpdate=!0),n}function lb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=cu(cg):r=lg,e.setTexture2D(t||r,s)}function cb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fg,s)}function hb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=cu(hg):r=dg,e.setTextureCube(t||r,s)}function ub(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ug,s)}function fb(n){switch(n){case 5126:return XM;case 35664:return YM;case 35665:return ZM;case 35666:return JM;case 35674:return jM;case 35675:return QM;case 35676:return KM;case 5124:case 35670:return tb;case 35667:case 35671:return eb;case 35668:case 35672:return nb;case 35669:case 35673:return ib;case 5125:return sb;case 36294:return rb;case 36295:return ab;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return lb;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return hb;case 36289:case 36303:case 36311:case 36292:return ub}}function db(n,t){n.uniform1fv(this.addr,t)}function pb(n,t){let e=Pa(t,this.size,2);n.uniform2fv(this.addr,e)}function mb(n,t){let e=Pa(t,this.size,3);n.uniform3fv(this.addr,e)}function gb(n,t){let e=Pa(t,this.size,4);n.uniform4fv(this.addr,e)}function _b(n,t){let e=Pa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xb(n,t){let e=Pa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vb(n,t){let e=Pa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yb(n,t){n.uniform1iv(this.addr,t)}function Mb(n,t){n.uniform2iv(this.addr,t)}function bb(n,t){n.uniform3iv(this.addr,t)}function Sb(n,t){n.uniform4iv(this.addr,t)}function wb(n,t){n.uniform1uiv(this.addr,t)}function Tb(n,t){n.uniform2uiv(this.addr,t)}function Ab(n,t){n.uniform3uiv(this.addr,t)}function Eb(n,t){n.uniform4uiv(this.addr,t)}function Cb(n,t,e){let i=this.cache,s=t.length,r=lu(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=cu(cg):a=lg;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Rb(n,t,e){let i=this.cache,s=t.length,r=lu(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fg,r[a])}function Ib(n,t,e){let i=this.cache,s=t.length,r=lu(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=cu(hg):a=dg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Pb(n,t,e){let i=this.cache,s=t.length,r=lu(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ug,r[a])}function Lb(n){switch(n){case 5126:return db;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return _b;case 35675:return xb;case 35676:return vb;case 5124:case 35670:return yb;case 35667:case 35671:return Mb;case 35668:case 35672:return bb;case 35669:case 35673:return Sb;case 5125:return wb;case 36294:return Tb;case 36295:return Ab;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Pb}}var Ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fb(e.type)}},Dd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lb(e.type)}},Nd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Rd=/(\w+)(\])?(\[|\.)?/g;function qm(n,t){n.seq.push(t),n.map[t.id]=t}function Db(n,t,e){let i=n.name,s=i.length;for(Rd.lastIndex=0;;){let r=Rd.exec(i),a=Rd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qm(e,c===void 0?new Ld(o,n,t):new Dd(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Nd(o),qm(e,u)),e=u}}}var Ra=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Db(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Xm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Nb=37297,Ub=0;function Fb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ym=new re;function Ob(n){Re._getMatrix(Ym,Re.workingColorSpace,n);let t=`mat3( ${Ym.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case fo:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fb(n.getShaderSource(t),o)}else return r}function Bb(n,t){let e=Ob(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kb={[Qf]:"Linear",[Kf]:"Reinhard",[td]:"Cineon",[ed]:"ACESFilmic",[id]:"AgX",[Aa]:"Neutral",[nd]:"Custom"};function zb(n,t){let e=kb[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var su=new D;function Gb(){Re.getLuminanceCoefficients(su);let n=su.x.toFixed(4),t=su.y.toFixed(4),e=su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Hb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function jo(n){return n!==""}function Jm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $b=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(n){return n.replace($b,qb)}function qb(n,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ud(e)}var Xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qm(n){return n.replace(Xb,Yb)}function Yb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Km(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Zb={[Er]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function Jb(n){return Zb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jb={[Qs]:"ENVMAP_MODE_REFRACTION"};function Qb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kb={[jf]:"ENVMAP_BLENDING_MULTIPLY",[dm]:"ENVMAP_BLENDING_MIX",[pm]:"ENVMAP_BLENDING_ADD"};function tS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Kb[n.combine]||"ENVMAP_BLENDING_NONE"}function eS(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qb(e),u=tS(e),f=Vb(e),d=Hb(r),m=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(jo).join(`
`),p.length>0&&(p+=`
`)):(g=[Km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),p=[Km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ss?"#define TONE_MAPPING":"",e.toneMapping!==ss?xe.tonemapping_pars_fragment:"",e.toneMapping!==ss?zb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Bb("linearToOutputTexel",e.outputColorSpace),Gb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),a=Ud(a),a=Jm(a,e),a=jm(a,e),o=Ud(o),o=Jm(o,e),o=jm(o,e),a=Qm(a),o=Qm(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+a,w=_+p+o,b=Xm(s,s.VERTEX_SHADER,v),E=Xm(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",G=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(E)||"",H=N.trim(),W=G.trim(),j=O.trim(),q=!0,at=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,E);else{let J=Zm(s,b,"vertex"),ot=Zm(s,E,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+J+`
`+ot)}else H!==""?ee("WebGLProgram: Program Info Log:",H):(W===""||j==="")&&(at=!1);at&&(R.diagnostics={runnable:q,programLog:H,vertexShader:{log:W,prefix:g},fragmentShader:{log:j,prefix:p}})}s.deleteShader(b),s.deleteShader(E),x=new Ra(s,m),S=Wb(s,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Nb)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ub++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var nS=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Od(t),e.set(t,i)),i}},Od=class{constructor(t){this.id=nS++,this.code=t,this.usedTimes=0}};function iS(n){return n===Ks||n===Yo||n===Zo}function sS(n,t,e,i,s,r){let a=new ga,o=new Fd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,P,R,N,G){let O=R.fog,H=N.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||W,j),at=f[x.type],J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let ot=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,St=ot!==void 0?ot.length:0,Nt=0;H.morphAttributes.position!==void 0&&(Nt=1),H.morphAttributes.normal!==void 0&&(Nt=2),H.morphAttributes.color!==void 0&&(Nt=3);let ie,tt,Ct,Bt;if(at){let X=os[at];ie=X.vertexShader,tt=X.fragmentShader}else{ie=x.vertexShader,tt=x.fragmentShader;let X=o.getVertexShaderStage(x),le=o.getFragmentShaderStage(x);o.update(x,X,le),Ct=X.id,Bt=le.id}let qt=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Zt=N.isInstancedMesh===!0,He=N.isBatchedMesh===!0,jt=!!x.map,de=!!x.matcap,Ce=!!q,rt=Ce&&q.isPMREMTexture===!0,vt=!!x.aoMap,mt=!!x.lightMap,Ot=!!x.bumpMap&&x.wireframe===!1,wt=!!x.normalMap,oe=!!x.displacementMap,$t=!!x.emissiveMap,ge=!!x.metalnessMap,be=!!x.roughnessMap,Ie=x.anisotropy>0,B=x.clearcoat>0,ln=x.diffuseRoughness>0,_e=x.dispersion>0,Be=x.retroreflectivity>0,yt=x.iridescence>0,en=x.sheen>0,Qt=x.transmission>0,se=Ie&&!!x.anisotropyMap,I=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,$=B&&!!x.clearcoatRoughnessMap,ht=ln&&!!x.diffuseRoughnessMap,st=yt&&!!x.iridescenceMap,xt=yt&&!!x.iridescenceThicknessMap,Tt=en&&!!x.sheenColorMap,et=en&&!!x.sheenRoughnessMap,nt=!!x.specularMap,Mt=!!x.specularColorMap,zt=!!x.specularIntensityMap,L=Qt&&!!x.transmissionMap,K=Qt&&!!x.thicknessMap,ut=!!x.gradientMap,pt=!!x.alphaMap,At=x.alphaTest>0,Pt=!!x.alphaHash,z=!!x.extensions,ct=ss;x.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Kt=rt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Gt={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:ie,fragmentShader:tt,defines:x.defines,customVertexShaderID:Ct,customFragmentShaderID:Bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:He,batchingColor:He&&N._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&N.instanceColor!==null,instancingMorph:Zt&&N.morphTexture!==null,outputColorSpace:qt===null?n.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:jt,matcap:de,envMap:Ce,envMapMode:Ce&&q.mapping,envMapPMREM:rt,envMapMaxLod:rt?Kt.length-1:null,envMapSize:rt?Kt[0].width:null,aoMap:vt,lightMap:mt,bumpMap:Ot,normalMap:wt,displacementMap:oe,emissiveMap:$t,normalMapObjectSpace:wt&&x.normalMapType===_m,normalMapTangentSpace:wt&&x.normalMapType===eu,packedNormalMap:wt&&x.normalMapType===eu&&iS(x.normalMap.format),metalnessMap:ge,roughnessMap:be,anisotropy:Ie,anisotropyMap:se,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:ln,diffuseRoughnessMap:ht,dispersion:_e,retroreflection:Be,iridescence:yt,iridescenceMap:st,iridescenceThicknessMap:xt,sheen:en,sheenColorMap:Tt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:Mt,specularIntensityMap:zt,transmission:Qt,transmissionMap:L,thicknessMap:K,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Ta&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:At,alphaHash:Pt,combine:x.combine,mapUv:jt&&d(x.map.channel),aoMapUv:vt&&d(x.aoMap.channel),lightMapUv:mt&&d(x.lightMap.channel),bumpMapUv:Ot&&d(x.bumpMap.channel),normalMapUv:wt&&d(x.normalMap.channel),displacementMapUv:oe&&d(x.displacementMap.channel),emissiveMapUv:$t&&d(x.emissiveMap.channel),metalnessMapUv:ge&&d(x.metalnessMap.channel),roughnessMapUv:be&&d(x.roughnessMap.channel),anisotropyMapUv:se&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:Mt&&d(x.specularColorMap.channel),specularIntensityMapUv:zt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:pt&&d(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(wt||Ie),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(jt||pt),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Rt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Nt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(X=>X.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:jt&&x.map.isVideoTexture===!0&&Re.getTransfer(x.map.colorSpace)===ke,decodeVideoTextureEmissive:$t&&x.emissiveMap.isVideoTexture===!0&&Re.getTransfer(x.emissiveMap.colorSpace)===ke,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===si,flipSided:x.side===ti,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:z&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z&&x.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(S,x),_(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=f[x.type],P;if(S){let R=os[S];P=Nm.clone(R.uniforms)}else P=x.uniforms;return P}function w(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new eS(n,S,x,s),c.push(P),h.set(S,P)),P}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:y}}function rS(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function aS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function tg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function eg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,g,p,_){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:_},n[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=p,v.group=_),t++,v}function l(f,d,m,g,p,_,v){v.reversedDepth===!0&&(p=-p);let w=o(f,d,m,g,p,_);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(f,d,m,g,p,_){let v=o(f,d,m,g,p,_);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||aS),i.length>1&&i.sort(d||tg),s.length>1&&s.sort(d||tg)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function oS(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new eg,n.set(i,[a])):s>=r.length?(a=new eg,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function lS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ue};break;case"SpotLight":e={position:new D,direction:new D,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function cS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hS=0;function uS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fS(n){let t=new lS,e=cS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Pe,a=new Pe;function o(c){let h=0,u=0,f=0,d=0,m=0,g=0,p=0,_=0,v=0,w=0,b=0,E=0,y=0,x=0,S=0,P=0;c.sort(uS);for(let N=0,G=c.length;N<G;N++){let O=c[N],H=O.color,W=O.intensity,j=O.distance,q=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ks?q=O.shadow.map.texture:q=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=H.r*W,u+=H.g*W,f+=H.b*W;else if(O.isSunLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,ot=e.get(O);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[m]=ot,i.sunShadowMap[m]=q;let St=J.getViewportCount();for(let Nt=0;Nt<St;Nt++)i.sunShadowMatrix[g+Nt]=J.getMatrix(Nt),i.sunShadowCascade[g+Nt]=J._cascadeData[Nt];g+=St,m++}i.sun[d]=at,d++}else if(O.isDirectionalLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let J=O.shadow,ot=e.get(O);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize=J.mapSize,i.directionalShadow[p]=ot,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=O.shadow.matrix,E++}i.directional[p]=at,p++}else if(O.isSpotLight){let at=t.get(O);at.position.setFromMatrixPosition(O.matrixWorld),at.color.copy(H).multiplyScalar(W),at.distance=j,at.coneCos=Math.cos(O.angle),at.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),at.decay=O.decay,i.spot[v]=at;let J=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,J.updateMatrices(O),O.castShadow&&P++),i.spotLightMatrix[v]=J.matrix,O.castShadow){let ot=e.get(O);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize=J.mapSize,i.spotShadow[v]=ot,i.spotShadowMap[v]=q,x++}v++}else if(O.isRectAreaLight){let at=t.get(O);at.color.copy(H).multiplyScalar(W),at.halfWidth.set(O.width*.5,0,0),at.halfHeight.set(0,O.height*.5,0),i.rectArea[w]=at,w++}else if(O.isPointLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),at.distance=O.distance,at.decay=O.decay,O.castShadow){let J=O.shadow,ot=e.get(O);ot.shadowIntensity=J.intensity,ot.shadowBias=J.bias,ot.shadowNormalBias=J.normalBias,ot.shadowRadius=J.radius,ot.shadowMapSize=J.mapSize,ot.shadowCameraNear=J.camera.near,ot.shadowCameraFar=J.camera.far,i.pointShadow[_]=ot,i.pointShadowMap[_]=q,i.pointShadowMatrix[_]=O.shadow.matrix,y++}i.point[_]=at,_++}else if(O.isHemisphereLight){let at=t.get(O);at.skyColor.copy(O.color).multiplyScalar(W),at.groundColor.copy(O.groundColor).multiplyScalar(W),i.hemi[b]=at,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==_||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=w,i.point.length=_,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=p,R.pointLength=_,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=S,i.version=hS++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,p=0,_=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let b=c[v];if(b.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(_),u++}else if(b.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),f++}else if(b.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),d++}else if(b.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(_),p++}}}return{setup:o,setupView:l,state:i}}function ng(n){let t=new fS(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dS(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ng(n),t.set(s,[o])):r>=a.length?(o=new ng(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var pS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mS=`uniform sampler2D shadow_pass;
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
}`,gS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],_S=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],ig=new Pe,Jo=new D,Id=new D;function xS(n,t,e){let i=new $s,s=new gt,r=new gt,a=new Xe,o=new ih,l=new sh,c={},h=e.maxTextureSize,u={[js]:ti,[ti]:js,[si]:si},f=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:pS,fragmentShader:mS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ye;m.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Le(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let _=this.type;this.render=function(y,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Y0&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Cr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=_!==this.type;O&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=y.length;H<W;H++){let j=y[H],q=j.shadow;if(q===void 0){ee("WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let at=q.getFrameExtents();s.multiply(at),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,q.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=J,q.map===null||O===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===wa){if(j.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new fi(s.x,s.y,{format:Ks,type:Hi,minFilter:jn,magFilter:jn,generateMipmaps:!1}),q.map.texture.name=j.name+".shadowMap",q.map.depthTexture=new As(s.x,s.y,Ti),q.map.depthTexture.name=j.name+".shadowMapDepth",q.map.depthTexture.format=ts,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=an,q.map.depthTexture.magFilter=an}else j.isPointLight?(q.map=new Qo(s.x),q.map.depthTexture=new bo(s.x,Vi)):(q.map=new fi(s.x,s.y),q.map.depthTexture=new As(s.x,s.y,Vi)),q.map.depthTexture.name=j.name+".shadowMap",q.map.depthTexture.format=ts,this.type===Er?(q.map.depthTexture.compareFunction=J?pd:dd,q.map.depthTexture.minFilter=jn,q.map.depthTexture.magFilter=jn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=an,q.map.depthTexture.magFilter=an);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ot=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();j.isPointLight!==!0&&q.updateMatrices(j,S);let St=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let Nt=0;Nt<ot;Nt++){let ie=q.getCamera(Nt);if(j.isPointLight){let tt=q.camera,Ct=q.matrix,Bt=j.distance||tt.far;Bt!==tt.far&&(tt.far=Bt,tt.updateProjectionMatrix()),Jo.setFromMatrixPosition(j.matrixWorld),tt.position.copy(Jo),Id.copy(tt.position),Id.add(gS[Nt]),tt.up.copy(_S[Nt]),tt.lookAt(Id),tt.updateMatrixWorld(),Ct.makeTranslation(-Jo.x,-Jo.y,-Jo.z),ig.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ig,tt.coordinateSystem,tt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Nt),n.clear();else{Nt===0&&(n.setRenderTarget(q.map),n.clear());let tt=q.getViewport(Nt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),G.viewport(a)}i=q.getFrustum(Nt),b(x,S,ie,j,St,this.type)}q.isPointLightShadow!==!0&&this.type===wa&&v(q,S),q.needsUpdate=!1}_=this.type,p.needsUpdate=!1,n.setRenderTarget(P,R,N)};function v(y,x){let S=t.update(g);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new fi(s.x,s.y,{format:Ks,type:Hi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,g,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(x,null,S,d,g,null)}function w(y,x,S,P){let R=null,N=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=R.uuid,O=x.uuid,H=c[G];H===void 0&&(H={},c[G]=H);let W=H[O];W===void 0&&(W=R.clone(),H[O]=W,x.addEventListener("dispose",E)),R=W}if(R.visible=x.visible,R.wireframe=x.wireframe,P===wa?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=n.properties.get(R);G.light=S}return R}function b(y,x,S,P,R,N){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===wa)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let H=t.update(y),W=y.material;if(Array.isArray(W)){let j=H.groups;for(let q=0,at=j.length;q<at;q++){let J=j[q],ot=W[J.materialIndex];if(ot&&ot.visible){let St=w(y,ot,P,N);y.onBeforeShadow(n,y,x,S,H,St,J),n.renderBufferDirect(S,null,H,St,y,J),y.onAfterShadow(n,y,x,S,H,St,J)}}}else if(W.visible){let j=w(y,W,P,N);y.onBeforeShadow(n,y,x,S,H,j,null),n.renderBufferDirect(S,null,H,j,y,null),y.onAfterShadow(n,y,x,S,H,j,null)}}let O=y.children;for(let H=0,W=O.length;H<W;H++)b(O[H],x,S,P,R,N)}function E(y){y.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],R=y.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function vS(n,t){function e(){let L=!1,K=new Xe,ut=null,pt=new Xe(0,0,0,0);return{setMask:function(At){ut!==At&&!L&&(n.colorMask(At,At,At,At),ut=At)},setLocked:function(At){L=At},setClear:function(At,Pt,z,ct,Kt){Kt===!0&&(At*=ct,Pt*=ct,z*=ct),K.set(At,Pt,z,ct),pt.equals(K)===!1&&(n.clearColor(At,Pt,z,ct),pt.copy(K))},reset:function(){L=!1,ut=null,pt.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,ut=null,pt=null,At=null;return{setReversed:function(Pt){if(K!==Pt){let z=t.get("EXT_clip_control");Pt?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),K=Pt;let ct=At;At=null,this.setClear(ct)}},getReversed:function(){return K},setTest:function(Pt){Pt?Rt(n.DEPTH_TEST):Zt(n.DEPTH_TEST)},setMask:function(Pt){ut!==Pt&&!L&&(n.depthMask(Pt),ut=Pt)},setFunc:function(Pt){if(K&&(Pt=Cm[Pt]),pt!==Pt){switch(Pt){case Ic:n.depthFunc(n.NEVER);break;case Pc:n.depthFunc(n.ALWAYS);break;case Lc:n.depthFunc(n.LESS);break;case fa:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=Pt}},setLocked:function(Pt){L=Pt},setClear:function(Pt){At!==Pt&&(At=Pt,K&&(Pt=1-Pt),n.clearDepth(Pt))},reset:function(){L=!1,ut=null,pt=null,At=null,K=!1}}}function s(){let L=!1,K=null,ut=null,pt=null,At=null,Pt=null,z=null,ct=null,Kt=null;return{setTest:function(Gt){L||(Gt?Rt(n.STENCIL_TEST):Zt(n.STENCIL_TEST))},setMask:function(Gt){K!==Gt&&!L&&(n.stencilMask(Gt),K=Gt)},setFunc:function(Gt,X,le){(ut!==Gt||pt!==X||At!==le)&&(n.stencilFunc(Gt,X,le),ut=Gt,pt=X,At=le)},setOp:function(Gt,X,le){(Pt!==Gt||z!==X||ct!==le)&&(n.stencilOp(Gt,X,le),Pt=Gt,z=X,ct=le)},setLocked:function(Gt){L=Gt},setClear:function(Gt){Kt!==Gt&&(n.clearStencil(Gt),Kt=Gt)},reset:function(){L=!1,K=null,ut=null,pt=null,At=null,Pt=null,z=null,ct=null,Kt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],g=null,p=!1,_=null,v=null,w=null,b=null,E=null,y=null,x=null,S=new ue(0,0,0),P=0,R=!1,N=null,G=null,O=null,H=null,W=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,at=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=at>=1):J.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=at>=2);let ot=null,St={},Nt=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),tt=new Xe().fromArray(Nt),Ct=new Xe().fromArray(ie);function Bt(L,K,ut,pt){let At=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(L,Pt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let z=0;z<ut;z++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(K+z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return Pt}let qt={};qt[n.TEXTURE_2D]=Bt(n.TEXTURE_2D,n.TEXTURE_2D,1),qt[n.TEXTURE_CUBE_MAP]=Bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[n.TEXTURE_2D_ARRAY]=Bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qt[n.TEXTURE_3D]=Bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Rt(n.DEPTH_TEST),a.setFunc(fa),wt(!1),oe($f),Rt(n.CULL_FACE),mt(Cr);function Rt(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Zt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function He(L,K){return L===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[L]===K?!1:(n.bindFramebuffer(L,K),f[L]=K,!0)}function jt(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),f[L]||null}function de(L,K){let ut=m,pt=!1;if(L){ut=d.get(K),ut===void 0&&(ut=[],d.set(K,ut));let At=L.textures;if(ut.length!==At.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,z=At.length;Pt<z;Pt++)ut[Pt]=n.COLOR_ATTACHMENT0+Pt;ut.length=At.length,pt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,pt=!0);pt&&n.drawBuffers(ut)}function Ce(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let rt={[Rr]:n.FUNC_ADD,[J0]:n.FUNC_SUBTRACT,[j0]:n.FUNC_REVERSE_SUBTRACT};rt[Q0]=n.MIN,rt[K0]=n.MAX;let vt={[tm]:n.ZERO,[em]:n.ONE,[nm]:n.SRC_COLOR,[Zf]:n.SRC_ALPHA,[lm]:n.SRC_ALPHA_SATURATE,[am]:n.DST_COLOR,[sm]:n.DST_ALPHA,[im]:n.ONE_MINUS_SRC_COLOR,[Jf]:n.ONE_MINUS_SRC_ALPHA,[om]:n.ONE_MINUS_DST_COLOR,[rm]:n.ONE_MINUS_DST_ALPHA,[cm]:n.CONSTANT_COLOR,[hm]:n.ONE_MINUS_CONSTANT_COLOR,[um]:n.CONSTANT_ALPHA,[fm]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(L,K,ut,pt,At,Pt,z,ct,Kt,Gt){if(L===Cr){p===!0&&(Zt(n.BLEND),p=!1);return}if(p===!1&&(Rt(n.BLEND),p=!0),L!==Z0){if(L!==_||Gt!==R){if((v!==Rr||E!==Rr)&&(n.blendEquation(n.FUNC_ADD),v=Rr,E=Rr),Gt)switch(L){case Ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qf:n.blendFunc(n.ONE,n.ONE);break;case Xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",L);break}else switch(L){case Ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xf:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yf:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",L);break}w=null,b=null,y=null,x=null,S.set(0,0,0),P=0,_=L,R=Gt}return}At=At||K,Pt=Pt||ut,z=z||pt,(K!==v||At!==E)&&(n.blendEquationSeparate(rt[K],rt[At]),v=K,E=At),(ut!==w||pt!==b||Pt!==y||z!==x)&&(n.blendFuncSeparate(vt[ut],vt[pt],vt[Pt],vt[z]),w=ut,b=pt,y=Pt,x=z),(ct.equals(S)===!1||Kt!==P)&&(n.blendColor(ct.r,ct.g,ct.b,Kt),S.copy(ct),P=Kt),_=L,R=!1}function Ot(L,K){L.side===si?Zt(n.CULL_FACE):Rt(n.CULL_FACE);let ut=L.side===ti;K&&(ut=!ut),wt(ut),L.blending===Ta&&L.transparent===!1?mt(Cr):mt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let pt=L.stencilWrite;o.setTest(pt),pt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ge(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Rt(n.SAMPLE_ALPHA_TO_COVERAGE):Zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function wt(L){N!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),N=L)}function oe(L){L!==q0?(Rt(n.CULL_FACE),L!==G&&(L===$f?n.cullFace(n.BACK):L===X0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Zt(n.CULL_FACE),G=L}function $t(L){L!==O&&(q&&n.lineWidth(L),O=L)}function ge(L,K,ut){L?(Rt(n.POLYGON_OFFSET_FILL),(H!==K||W!==ut)&&(H=K,W=ut,a.getReversed()&&(K=-K,ut=-ut),n.polygonOffset(K,ut))):Zt(n.POLYGON_OFFSET_FILL)}function be(L){L?Rt(n.SCISSOR_TEST):Zt(n.SCISSOR_TEST)}function Ie(L){L===void 0&&(L=n.TEXTURE0+j-1),ot!==L&&(n.activeTexture(L),ot=L)}function B(L,K,ut){ut===void 0&&(ot===null?ut=n.TEXTURE0+j-1:ut=ot);let pt=St[ut];pt===void 0&&(pt={type:void 0,texture:void 0},St[ut]=pt),(pt.type!==L||pt.texture!==K)&&(ot!==ut&&(n.activeTexture(ut),ot=ut),n.bindTexture(L,K||qt[L]),pt.type=L,pt.texture=K)}function ln(){let L=St[ot];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _e(){try{n.compressedTexImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function yt(){try{n.texSubImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function en(){try{n.texSubImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function I(){try{n.texStorage2D(...arguments)}catch(L){te("WebGLState:",L)}}function T(){try{n.texStorage3D(...arguments)}catch(L){te("WebGLState:",L)}}function $(){try{n.texImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function ht(){try{n.texImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function st(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function xt(L,K){u[L]!==K&&(n.pixelStorei(L,K),u[L]=K)}function Tt(L){tt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),tt.copy(L))}function et(L){Ct.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Ct.copy(L))}function nt(L,K){let ut=c.get(K);ut===void 0&&(ut=new WeakMap,c.set(K,ut));let pt=ut.get(L);pt===void 0&&(pt=n.getUniformBlockIndex(K,L.name),n.uniformBlockBinding(K,pt,pt),ut.set(L,pt))}function Mt(L,K,ut){let At=c.get(K).get(L);l[At]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,At,ut),l[At]=ut)}function zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ot=null,St={},f={},l={},d=new WeakMap,m=[],g=null,p=!1,_=null,v=null,w=null,b=null,E=null,y=null,x=null,S=new ue(0,0,0),P=0,R=!1,N=null,G=null,O=null,H=null,W=null,tt.set(0,0,n.canvas.width,n.canvas.height),Ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Rt,disable:Zt,bindFramebuffer:He,getBoundFramebuffer:jt,drawBuffers:de,useProgram:Ce,setBlending:mt,setMaterial:Ot,setFlipSided:wt,setCullFace:oe,setLineWidth:$t,setPolygonOffset:ge,setScissorTest:be,activeTexture:Ie,bindTexture:B,unbindTexture:ln,compressedTexImage2D:_e,compressedTexImage3D:Be,texImage2D:$,texImage3D:ht,pixelStorei:xt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:Mt,texStorage2D:I,texStorage3D:T,texSubImage2D:yt,texSubImage3D:en,compressedTexSubImage2D:Qt,compressedTexSubImage3D:se,scissor:Tt,viewport:et,reset:zt}}function yS(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,g=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,T){return p?new OffscreenCanvas(I,T):po("canvas")}function v(I,T,$){let ht=1,st=se(I);if((st.width>$||st.height>$)&&(ht=$/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let xt=Math.floor(ht*st.width),Tt=Math.floor(ht*st.height);f===void 0&&(f=_(xt,Tt));let et=T?_(xt,Tt):f;return et.width=xt,et.height=Tt,et.getContext("2d").drawImage(I,0,0,xt,Tt),ee("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+xt+"x"+Tt+")."),et}else return"data"in I&&ee("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function w(I){return I.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,T,$,ht,st,xt=!1){if(I!==null){if(n[I]!==void 0)return n[I];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Tt;ht&&(Tt=t.get("EXT_texture_norm16"),Tt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===n.RED&&($===n.FLOAT&&(et=n.R32F),$===n.HALF_FLOAT&&(et=n.R16F),$===n.UNSIGNED_BYTE&&(et=n.R8),$===n.UNSIGNED_SHORT&&Tt&&(et=Tt.R16_EXT),$===n.SHORT&&Tt&&(et=Tt.R16_SNORM_EXT)),T===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.R8UI),$===n.UNSIGNED_SHORT&&(et=n.R16UI),$===n.UNSIGNED_INT&&(et=n.R32UI),$===n.BYTE&&(et=n.R8I),$===n.SHORT&&(et=n.R16I),$===n.INT&&(et=n.R32I)),T===n.RG&&($===n.FLOAT&&(et=n.RG32F),$===n.HALF_FLOAT&&(et=n.RG16F),$===n.UNSIGNED_BYTE&&(et=n.RG8),$===n.UNSIGNED_SHORT&&Tt&&(et=Tt.RG16_EXT),$===n.SHORT&&Tt&&(et=Tt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.RG8UI),$===n.UNSIGNED_SHORT&&(et=n.RG16UI),$===n.UNSIGNED_INT&&(et=n.RG32UI),$===n.BYTE&&(et=n.RG8I),$===n.SHORT&&(et=n.RG16I),$===n.INT&&(et=n.RG32I)),T===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.RGB8UI),$===n.UNSIGNED_SHORT&&(et=n.RGB16UI),$===n.UNSIGNED_INT&&(et=n.RGB32UI),$===n.BYTE&&(et=n.RGB8I),$===n.SHORT&&(et=n.RGB16I),$===n.INT&&(et=n.RGB32I)),T===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),$===n.UNSIGNED_INT&&(et=n.RGBA32UI),$===n.BYTE&&(et=n.RGBA8I),$===n.SHORT&&(et=n.RGBA16I),$===n.INT&&(et=n.RGBA32I)),T===n.RGB&&($===n.UNSIGNED_SHORT&&Tt&&(et=Tt.RGB16_EXT),$===n.SHORT&&Tt&&(et=Tt.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),T===n.RGBA){let nt=xt?fo:Re.getTransfer(st);$===n.FLOAT&&(et=n.RGBA32F),$===n.HALF_FLOAT&&(et=n.RGBA16F),$===n.UNSIGNED_BYTE&&(et=nt===ke?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Tt&&(et=Tt.RGBA16_EXT),$===n.SHORT&&Tt&&(et=Tt.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(I,T){let $;return I?T===null||T===Vi||T===Pr?$=n.DEPTH24_STENCIL8:T===Ti?$=n.DEPTH32F_STENCIL8:T===Ea&&($=n.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===Pr?$=n.DEPTH_COMPONENT24:T===Ti?$=n.DEPTH_COMPONENT32F:T===Ea&&($=n.DEPTH_COMPONENT16),$}function S(I,T){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==jn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),g.register(I,T,T)}function R(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),g.unregister(T))}function N(I){O(I.target)}function G(I){H(I.target)}function O(I){I.removeEventListener("dispose",N),R(I),j(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function H(I){I.removeEventListener("dispose",G),R(I),at(I)}function W(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):O(T))}m.clear(),u.clear()}function j(I){let T=i.get(I);if(T.__webglInit===void 0)return;let $=I.source,ht=d.get($);if(ht){let st=ht[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&q(I),Object.keys(ht).length===0&&d.delete($)}i.remove(I)}function q(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let $=I.source,ht=d.get($);delete ht[T.__cacheKey],a.memory.textures--}function at(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let $=I.depthTexture;if($&&$.renderTarget===I&&O($),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let xt=0;xt<T.__webglFramebuffer[st].length;xt++)n.deleteFramebuffer(T.__webglFramebuffer[st][xt]);else n.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)n.deleteFramebuffer(T.__webglFramebuffer[st]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ht=I.textures;for(let st=0,xt=ht.length;st<xt;st++){let Tt=i.get(ht[st]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),a.memory.textures--),i.remove(ht[st])}i.remove(I)}let J=0;function ot(){J=0}function St(){return J}function Nt(I){J=I}function ie(){let I=J;return I>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,I}function tt(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Ct(I,T){let $=i.get(I);if(I.isVideoTexture&&en(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let ht=I.image;if(ht===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{mt($,I,T);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+T)}function Bt(I,T){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){mt($,I,T);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+T)}function qt(I,T){let $=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){mt($,I,T);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+T)}function Rt(I,T){let $=i.get(I);if(I.version>0&&$.__version!==I.version){Ot($,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+T)}let Zt={[Oc]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Bc]:n.MIRRORED_REPEAT},He={[an]:n.NEAREST,[xh]:n.NEAREST_MIPMAP_NEAREST,[rd]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[mm]:n.LINEAR_MIPMAP_NEAREST,[Ir]:n.LINEAR_MIPMAP_LINEAR},jt={[vm]:n.NEVER,[md]:n.ALWAYS,[ym]:n.LESS,[dd]:n.LEQUAL,[Mm]:n.EQUAL,[pd]:n.GEQUAL,[bm]:n.GREATER,[Sm]:n.NOTEQUAL};function de(I,T){let $=T.magFilter,ht=T.minFilter;if(T.type===Ti&&T.format!==ts&&T.format!==rs&&t.has("OES_texture_float_linear")===!1&&(($!==an||ht!==an&&ht!==xh)&&Ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=an,ht=ht!==an&&ht!==jn&&T.mipmaps.length>0?xh:an),n.texParameteri(I,n.TEXTURE_WRAP_S,Zt[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Zt[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Zt[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,He[$]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,He[ht]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,jt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==rd&&T.minFilter!==Ir||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(I,T){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",N),P(T));let ht=T.source,st=d.get(ht);st===void 0&&(st={},d.set(ht,st));let xt=tt(T);if(xt!==I.__cacheKey){st[xt]===void 0&&(st[xt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),st[xt].usedTimes++;let Tt=st[I.__cacheKey];Tt!==void 0&&(st[I.__cacheKey].usedTimes--,Tt.usedTimes===0&&q(T)),I.__cacheKey=xt,I.__webglTexture=st[xt].texture}return $}function rt(I,T,$){return Math.floor(Math.floor(I/$)/T)}function vt(I,T,$,ht){let xt=I.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,$,ht,T.data);else{xt.sort((zt,L)=>zt.start-L.start);let Tt=0;for(let zt=1;zt<xt.length;zt++){let L=xt[Tt],K=xt[zt],ut=L.start+L.count,pt=rt(K.start,T.width,4),At=rt(L.start,T.width,4);K.start<=ut+1&&pt===At&&rt(K.start+K.count-1,T.width,4)===pt?L.count=Math.max(L.count,K.start+K.count-L.start):(++Tt,xt[Tt]=K)}xt.length=Tt+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let zt=0,L=xt.length;zt<L;zt++){let K=xt[zt],ut=Math.floor(K.start/4),pt=Math.ceil(K.count/4),At=ut%T.width,Pt=Math.floor(ut/T.width),z=pt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,At,Pt,z,ct,$,ht,T.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function mt(I,T,$){let ht=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ht=n.TEXTURE_3D);let st=Ce(I,T),xt=T.source;e.bindTexture(ht,I.__webglTexture,n.TEXTURE0+$);let Tt=i.get(xt);if(xt.version!==Tt.__version||st===!0){if(e.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ct=Re.getPrimaries(Re.workingColorSpace),Kt=T.colorSpace===Rs?null:Re.getPrimaries(T.colorSpace),Gt=T.colorSpace===Rs||ct===Kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=v(T.image,!1,s.maxTextureSize);nt=Qt(T,nt);let Mt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type),L=y(T.internalFormat,Mt,zt,T.normalized,T.colorSpace,T.isVideoTexture);de(ht,T);let K,ut=T.mipmaps,pt=T.isVideoTexture!==!0,At=Tt.__version===void 0||st===!0,Pt=xt.dataReady,z=S(T,nt);if(T.isDepthTexture)L=x(T.format===rs,T.type),At&&(pt?e.texStorage2D(n.TEXTURE_2D,1,L,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,L,nt.width,nt.height,0,Mt,zt,null));else if(T.isDataTexture)if(ut.length>0){pt&&At&&e.texStorage2D(n.TEXTURE_2D,z,L,ut[0].width,ut[0].height);for(let ct=0,Kt=ut.length;ct<Kt;ct++)K=ut[ct],pt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,K.width,K.height,Mt,zt,K.data):e.texImage2D(n.TEXTURE_2D,ct,L,K.width,K.height,0,Mt,zt,K.data);T.generateMipmaps=!1}else pt?(At&&e.texStorage2D(n.TEXTURE_2D,z,L,nt.width,nt.height),Pt&&vt(T,nt,Mt,zt)):e.texImage2D(n.TEXTURE_2D,0,L,nt.width,nt.height,0,Mt,zt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pt&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,z,L,ut[0].width,ut[0].height,nt.depth);for(let ct=0,Kt=ut.length;ct<Kt;ct++)if(K=ut[ct],T.format!==Wi)if(Mt!==null)if(pt){if(Pt)if(T.layerUpdates.size>0){let Gt=Sd(K.width,K.height,T.format,T.type);for(let X of T.layerUpdates){let le=K.data.subarray(X*Gt/K.data.BYTES_PER_ELEMENT,(X+1)*Gt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,X,K.width,K.height,1,Mt,le)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,nt.depth,Mt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,L,K.width,K.height,nt.depth,0,K.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,nt.depth,Mt,zt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,L,K.width,K.height,nt.depth,0,Mt,zt,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pt&&At&&e.texStorage2D(n.TEXTURE_2D,z,L,ut[0].width,ut[0].height);for(let ct=0,Kt=ut.length;ct<Kt;ct++)K=ut[ct],T.format!==Wi?Mt!==null?pt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,K.width,K.height,Mt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,L,K.width,K.height,0,K.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,K.width,K.height,Mt,zt,K.data):e.texImage2D(n.TEXTURE_2D,ct,L,K.width,K.height,0,Mt,zt,K.data)}else if(T.isDataArrayTexture)if(pt){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,z,L,nt.width,nt.height,nt.depth),Pt)if(T.layerUpdates.size>0){let ct=Sd(nt.width,nt.height,T.format,T.type);for(let Kt of T.layerUpdates){let Gt=nt.data.subarray(Kt*ct/nt.data.BYTES_PER_ELEMENT,(Kt+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Kt,nt.width,nt.height,1,Mt,zt,Gt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,zt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,nt.width,nt.height,nt.depth,0,Mt,zt,nt.data);else if(T.isData3DTexture)pt?(At&&e.texStorage3D(n.TEXTURE_3D,z,L,nt.width,nt.height,nt.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,zt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,L,nt.width,nt.height,nt.depth,0,Mt,zt,nt.data);else if(T.isFramebufferTexture){if(At)if(pt)e.texStorage2D(n.TEXTURE_2D,z,L,nt.width,nt.height);else{let ct=nt.width,Kt=nt.height;for(let Gt=0;Gt<z;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,L,ct,Kt,0,Mt,zt,null),ct>>=1,Kt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ct){ct.appendChild(nt),u.add(T),ct.onpaint=le=>{let ye=le.changedElements;for(let cn of u)ye.includes(cn.image)&&(cn.needsUpdate=!0)},ct.requestPaint();return}let Kt;try{Kt=ct.getElementImageDefaultSize(nt)}catch(le){if(le.name!=="InvalidStateError")throw le;ct.requestPaint();return}let Gt=Math.ceil(Kt.width),X=Math.ceil(Kt.height);if(Gt===0||X===0)return;(At||I.__width!==Gt||I.__height!==X)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Gt,X,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Gt,I.__height=X),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:Gt,height:X}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(pt&&At){let ct=se(ut[0]);e.texStorage2D(n.TEXTURE_2D,z,L,ct.width,ct.height)}for(let ct=0,Kt=ut.length;ct<Kt;ct++)K=ut[ct],pt?Pt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Mt,zt,K):e.texImage2D(n.TEXTURE_2D,ct,L,Mt,zt,K);T.generateMipmaps=!1}else if(pt){if(At){let ct=se(nt);e.texStorage2D(n.TEXTURE_2D,z,L,ct.width,ct.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,zt,nt)}else e.texImage2D(n.TEXTURE_2D,0,L,Mt,zt,nt);w(T)&&T.mipmapsAutoUpdate===!0&&b(ht),Tt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ot(I,T,$){if(T.image.length!==6)return;let ht=Ce(I,T),st=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+$);let xt=i.get(st);if(st.version!==xt.__version||ht===!0){e.activeTexture(n.TEXTURE0+$);let Tt=Re.getPrimaries(Re.workingColorSpace),et=T.colorSpace===Rs?null:Re.getPrimaries(T.colorSpace),nt=T.colorSpace===Rs||Tt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Mt=T.isCompressedTexture||T.image[0].isCompressedTexture,zt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let X=0;X<6;X++)!Mt&&!zt?L[X]=v(T.image[X],!0,s.maxCubemapSize):L[X]=zt?T.image[X].image:T.image[X],L[X]=Qt(T,L[X]);let K=L[0],ut=r.convert(T.format,T.colorSpace),pt=r.convert(T.type),At=y(T.internalFormat,ut,pt,T.normalized,T.colorSpace),Pt=T.isVideoTexture!==!0,z=xt.__version===void 0||ht===!0,ct=st.dataReady,Kt=S(T,K);de(n.TEXTURE_CUBE_MAP,T);let Gt;if(T.isDepthTexture){if(At=x(T.format===rs,T.type),z)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,At,K.width,K.height);else for(let X=0;X<6;X++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,At,K.width,K.height,0,ut,pt,null)}else if(Mt){Pt&&z&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,At,K.width,K.height);for(let X=0;X<6;X++){Gt=L[X].mipmaps;for(let le=0;le<Gt.length;le++){let ye=Gt[le];T.format!==Wi?ut!==null?Pt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,0,0,ye.width,ye.height,ut,ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,At,ye.width,ye.height,0,ye.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,0,0,ye.width,ye.height,ut,pt,ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,At,ye.width,ye.height,0,ut,pt,ye.data)}}}else{if(Gt=T.mipmaps,Pt&&z){Gt.length>0&&Kt++;let X=se(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,At,X.width,X.height)}for(let X=0;X<6;X++)if(zt){Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,L[X].width,L[X].height,ut,pt,L[X].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,At,L[X].width,L[X].height,0,ut,pt,L[X].data);for(let le=0;le<Gt.length;le++){let cn=Gt[le].image[X].image;Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,0,0,cn.width,cn.height,ut,pt,cn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,At,cn.width,cn.height,0,ut,pt,cn.data)}}else{Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ut,pt,L[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,At,ut,pt,L[X]);for(let le=0;le<Gt.length;le++){let ye=Gt[le];Pt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,0,0,ut,pt,ye.image[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,At,ut,pt,ye.image[X])}}}w(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),xt.__version=st.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function wt(I,T,$,ht,st,xt){let Tt=r.convert($.format,$.colorSpace),et=r.convert($.type),nt=y($.internalFormat,Tt,et,$.normalized,$.colorSpace),Mt=i.get(T),zt=i.get($);if(zt.__renderTarget=T,!Mt.__hasExternalTextures){let L=Math.max(1,T.width>>xt),K=Math.max(1,T.height>>xt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,xt,nt,L,K,T.depth,0,Tt,et,null):e.texImage2D(st,xt,nt,L,K,0,Tt,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),yt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,st,zt.__webglTexture,0,Be(T)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,st,zt.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(I,T,$){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let ht=T.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,xt=x(T.stencilBuffer,st),Tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(T),xt,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(T),xt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,xt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,I)}else{let ht=T.textures;for(let st=0;st<ht.length;st++){let xt=ht[st],Tt=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),nt=y(xt.internalFormat,Tt,et,xt.normalized,xt.colorSpace);yt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(T),nt,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(T),nt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,nt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(I,T,$){let ht=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(T.depthTexture);st.__renderTarget=T;let xt=ht?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||xt.width!==T.width||xt.height!==T.height)&&(xt.width=T.width,xt.height=T.height,T.depthTexture.needsUpdate=!0),ht?Rt(T.depthTexture,0):Ct(T.depthTexture,0);let Tt=st.__webglTexture,et=Be(T),nt=ht?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Mt=T.depthTexture.format===rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ts)yt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,nt,Tt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,nt,Tt,0);else if(T.depthTexture.format===rs)yt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,nt,Tt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,nt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(I){let T=i.get(I),$=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ht=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ht){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=ht}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let ht=0;ht<6;ht++)$t(T.__webglFramebuffer[ht],I,ht);else I.texture.mipmaps.length>0?$t(T.__webglFramebuffer[0],I,0):$t(T.__webglFramebuffer,I,0);else if($){T.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ht]),T.__webglDepthbuffer[ht]===void 0)T.__webglDepthbuffer[ht]=n.createRenderbuffer(),oe(T.__webglDepthbuffer[ht],I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,xt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),oe(T.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(I,T,$){let ht=i.get(I);T!==void 0&&wt(ht.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&ge(I)}function Ie(I){let T=I.texture,$=i.get(I),ht=i.get(T);I.addEventListener("dispose",G),P(I);let st=I.textures,xt=I.isWebGLCubeRenderTarget===!0,Tt=st.length>1;if(Tt||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=T.version,a.memory.textures++),xt){$.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){$.__webglFramebuffer[et]=[];for(let nt=0;nt<T.mipmaps.length;nt++)$.__webglFramebuffer[et][nt]=n.createFramebuffer()}else $.__webglFramebuffer[et]=n.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)$.__webglFramebuffer[et]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let et=0,nt=st.length;et<nt;et++){let Mt=i.get(st[et]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&yt(I)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];$.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[et]);let Mt=r.convert(nt.format,nt.colorSpace),zt=r.convert(nt.type),L=y(nt.internalFormat,Mt,zt,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),K=Be(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,L,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,$.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),oe($.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),de(n.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)wt($.__webglFramebuffer[et][nt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else wt($.__webglFramebuffer[et],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);w(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let et=0,nt=st.length;et<nt;et++){let Mt=st[et],zt=i.get(Mt),L=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,zt.__webglTexture),de(L,Mt),wt($.__webglFramebuffer,I,Mt,n.COLOR_ATTACHMENT0+et,L,0),w(Mt)&&b(L)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),de(et,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)wt($.__webglFramebuffer[nt],I,T,n.COLOR_ATTACHMENT0,et,nt);else wt($.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,et,0);w(T)?b(et):T.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ge(I)}function B(I){let T=I.textures;for(let $=0,ht=T.length;$<ht;$++){let st=T[$];if(w(st)&&st.mipmapsAutoUpdate===!0){let xt=E(I),Tt=i.get(st).__webglTexture;e.bindTexture(xt,Tt),b(xt),e.unbindTexture()}}}let ln=[];function _e(I){if(I.samples>0){if(yt(I)===!1){let T=I.textures,$=I.width,ht=I.height,st=n.COLOR_BUFFER_BIT,xt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(I),et=T.length>1;if(et)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);let zt=i.get(T[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,zt,0)}n.blitFramebuffer(0,0,$,ht,0,0,$,ht,st,n.NEAREST),l===!0&&(ln.length=0,ln.push(n.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ln.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ln))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);let zt=i.get(T[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Be(I){return Math.min(s.maxSamples,I.samples)}function yt(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function en(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Qt(I,T){let $=I.colorSpace,ht=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==uo&&$!==Rs&&(Re.getTransfer($)===ke?(ht!==Wi||st!==ri)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",$)),T}function se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=ot,this.getTextureUnits=St,this.setTextureUnits=Nt,this.setTexture2D=Ct,this.setTexture2DArray=Bt,this.setTexture3D=qt,this.setTextureCube=Rt,this.rebindTextures=be,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=yt,this.dispose=W}function MS(n,t){function e(i,s=Rs){let r,a=Re.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===yh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ad)return n.BYTE;if(i===od)return n.SHORT;if(i===Ea)return n.UNSIGNED_SHORT;if(i===vh)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Hi)return n.HALF_FLOAT;if(i===hd)return n.ALPHA;if(i===ud)return n.RGB;if(i===Wi)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===fd)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===wh)return n.RGBA_INTEGER;if(i===Wo||i===$o||i===qo||i===Xo)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Th||i===Ah||i===Eh||i===Ch)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rh||i===Ih||i===Ph||i===Lh||i===Dh||i===Yo||i===Nh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rh||i===Ih)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ph)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lh)return r.COMPRESSED_R11_EAC;if(i===Dh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yo)return r.COMPRESSED_RG11_EAC;if(i===Nh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uh||i===Fh||i===Oh||i===Bh||i===kh||i===zh||i===Gh||i===Vh||i===Hh||i===Wh||i===$h||i===qh||i===Xh||i===Yh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$h)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zh||i===Jh||i===jh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zh)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qh||i===Kh||i===Zo||i===tu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var bS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SS=`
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

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new is({vertexShader:bS,fragmentShader:SS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Uo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends es{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=typeof XRWebGLBinding<"u",p=new Bd,_={},v=e.getContextAttributes(),w=null,b=null,E=[],y=[],x=new gt,S=null,P=null,R=new kn;R.viewport=new Xe;let N=new kn;N.viewport=new Xe;let G=[R,N],O=new gh,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Ct=E[tt];return Ct===void 0&&(Ct=new _a,E[tt]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(tt){let Ct=E[tt];return Ct===void 0&&(Ct=new _a,E[tt]=Ct),Ct.getGripSpace()},this.getHand=function(tt){let Ct=E[tt];return Ct===void 0&&(Ct=new _a,E[tt]=Ct),Ct.getHandSpace()};function j(tt){let Ct=y.indexOf(tt.inputSource);if(Ct===-1)return;let Bt=E[Ct];Bt!==void 0&&(Bt.update(tt.inputSource,tt.frame,c||a),Bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",at);for(let tt=0;tt<E.length;tt++){let Ct=y[tt];Ct!==null&&(y[tt]=null,E[tt].disconnect(Ct))}H=null,W=null,p.reset();for(let tt in _)delete _[tt];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,b=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let tt=P.camera;tt.fov=P.fov,tt.zoom=P.zoom,tt.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",q),s.addEventListener("inputsourceschange",at),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,qt=null,Rt=null;v.depth&&(Rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=v.stencil?rs:ts,qt=v.stencil?Pr:Vi);let Zt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new fi(f.textureWidth,f.textureHeight,{format:Wi,type:ri,depthTexture:new As(f.textureWidth,f.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new fi(d.framebufferWidth,d.framebufferHeight,{format:Wi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at(tt){for(let Ct=0;Ct<tt.removed.length;Ct++){let Bt=tt.removed[Ct],qt=y.indexOf(Bt);qt>=0&&(y[qt]=null,E[qt].disconnect(Bt))}for(let Ct=0;Ct<tt.added.length;Ct++){let Bt=tt.added[Ct],qt=y.indexOf(Bt);if(qt===-1){for(let Zt=0;Zt<E.length;Zt++)if(Zt>=y.length){y.push(Bt),qt=Zt;break}else if(y[Zt]===null){y[Zt]=Bt,qt=Zt;break}if(qt===-1)break}let Rt=E[qt];Rt&&Rt.connect(Bt)}}function J(tt,Ct){Ct===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Ct.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let Ct=tt.near,Bt=tt.far;p.texture!==null&&(p.depthNear>0&&(Ct=p.depthNear),p.depthFar>0&&(Bt=p.depthFar)),O.near=N.near=R.near=Ct,O.far=N.far=R.far=Bt,(H!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,W=O.far),O.layers.mask=tt.layers.mask|6,R.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let qt=tt.parent,Rt=O.cameras;J(O,qt);for(let Zt=0;Zt<Rt.length;Zt++)J(Rt[Zt],qt);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&tt.isPerspectiveCamera&&(P={camera:tt,fov:tt.fov,zoom:tt.zoom}),ot(tt,O,qt)};function ot(tt,Ct,Bt){Bt===null?tt.matrix.copy(Ct.matrixWorld):(tt.matrix.copy(Bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(Ct.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(Ct.projectionMatrix),tt.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=zc*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(tt){return _[tt]};let St=null;function Nt(tt,Ct){if(h=Ct.getViewerPose(c||a),m=Ct,h!==null){let Bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let qt=!1;Bt.length!==O.cameras.length&&(O.cameras.length=0,qt=!0);for(let jt=0;jt<Bt.length;jt++){let de=Bt[jt],Ce=null;if(d!==null)Ce=d.getViewport(de);else{let vt=u.getViewSubImage(f,de);Ce=vt.viewport,jt===0&&(t.setRenderTargetTextures(b,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(b))}let rt=G[jt];rt===void 0&&(rt=new kn,rt.layers.enable(jt),rt.viewport=new Xe,G[jt]=rt),rt.matrix.fromArray(de.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(de.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),jt===0&&(O.matrix.copy(rt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),qt===!0&&O.cameras.push(rt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let jt=u.getDepthInformation(Bt[0]);jt&&jt.isValid&&jt.texture&&p.init(jt,s.renderState)}if(Rt&&Rt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let jt=0;jt<Bt.length;jt++){let de=Bt[jt].camera;if(de){let Ce=_[de];Ce||(Ce=new So,_[de]=Ce);let rt=u.getCameraImage(de);Ce.sourceTexture=rt}}}}for(let Bt=0;Bt<E.length;Bt++){let qt=y[Bt],Rt=E[Bt];qt!==null&&Rt!==void 0&&Rt.update(qt,Ct,c||a)}St&&St(tt,Ct),Ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ct}),m=null}let ie=new sg;ie.setAnimationLoop(Nt),this.setAnimationLoop=function(tt){St=tt},this.dispose=function(){}}},wS=new Pe,pg=new re;pg.set(-1,0,0,0,1,0,0,0,1);function TS(n,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function i(p,_){_.color.getRGB(p.fogColor.value,yd(n)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,v,w,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),u(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),f(p,_),_.isMeshPhysicalMaterial&&d(p,_,b)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),g(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,v,w):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===ti&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===ti&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let v=t.get(_),w=v.envMap,b=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(wS.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pg),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,v,w){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*v,p.scale.value=w*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function u(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function f(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function d(p,_,v){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ti&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function g(p,_){let v=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function AS(n,t,e,i){let s={},r={};function a(v,w){let b=w.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,w){let b=s[v.id];b===void 0&&(m(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",p));let E=w.program;i.updateUBOMapping(v,E);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let w=n.createBuffer(),b=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],b=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let y=0,x=b.length;y<x;y++){let S=b[y];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],y,P,E);else h(S,y,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,b,E){if(f(v,w,b,E)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let R=x[P],N=g(R,!0);u(R,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function u(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function f(v,w,b,E){let y=v.value,x=w+"_"+b;if(Array.isArray(y)){E[x]===void 0&&(E[x]=[]);let S=E[x],P=!1;for(let R=0;R<y.length;R++)d(y[R],S,R)===!0&&(P=!0);return P}return d(y,E,x)}function d(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{let E=w[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let w=v.uniforms,b=0,E=16;for(let x=0,S=w.length;x<S;x++){let P=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,N=P.length;R<N;R++){let G=P[R],O=Array.isArray(G.value)?G.value:[G.value],H=Array.isArray(w[x])||Array.isArray(G.value),W=b;for(let q=0,at=O.length;q<at;q++){let J=O[q],ot=g(J,H),St=b%E,Nt=St%ot.boundary,ie=St+Nt;b+=Nt,ie!==0&&E-ie<ot.storage&&(b+=E-ie),q===0&&(W=b),b+=ot.storage}let j=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new j((b-W)/Float32Array.BYTES_PER_ELEMENT),G.__offset=W}}let y=b%E;return y>0&&(b+=E-y),v.__size=b,v.__cache={},this}function g(v,w){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(v){let w=v.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function _(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:_}}var ES=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function CS(){return as===null&&(as=new Wc(ES,16,16,Ks,Hi),as.name="DFG_LUT",as.minFilter=jn,as.magFilter=jn,as.wrapS=Qi,as.wrapT=Qi,as.generateMipmaps=!1,as.needsUpdate=!0),as}var Ko=class{constructor(t={}){let{canvas:e=Tm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ri}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let g=d,p=new Set([wh,Sh,bh]),_=new Set([ri,Vi,Ea,Pr,yh,Mh]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,y=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,G=null,O=null,H=null,W=null;this._outputColorSpace=Bn;let j=0,q=0,at=null,J=-1,ot=null,St=new Xe,Nt=new Xe,ie=null,tt=new ue(0),Ct=0,Bt=e.width,qt=e.height,Rt=1,Zt=null,He=null,jt=new Xe(0,0,Bt,qt),de=new Xe(0,0,Bt,qt),Ce=!1,rt=new $s,vt=new $c,mt=!1,Ot=!1,wt=new Pe,oe=new D,$t=new Xe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ie(){return at===null?Rt:1}let B=i;function ln(A,F){return e.getContext(A,F)}let _e,Be,yt,en,Qt,se,I,T,$,ht,st,xt,Tt,et,nt,Mt,zt,L,K,ut,pt,At,Pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",X,!1),B===null){let F="webgl2";if(B=ln(F,A),B===null)throw ln(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}z()}catch(A){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",X,!1),te("WebGLRenderer: "+A.message),A}function z(){_e=new kM(B),_e.init(),pt=new MS(B,_e),Be=new CM(B,_e,t,pt),yt=new vS(B,_e),Be.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),O=B.createFramebuffer(),H=B.createFramebuffer(),W=B.createFramebuffer(),en=new VM(B),Qt=new rS,se=new yS(B,_e,yt,Qt,Be,pt,en),I=new BM(R),T=new G1(B),At=new AM(B,T),$=new zM(B,T,en,At),ht=new WM(B,$,T,At,en),L=new HM(B,Be,se),nt=new RM(Qt),st=new sS(R,I,_e,Be,At,nt),xt=new TS(R,Qt),Tt=new oS,et=new dS(_e),zt=new TM(R,I,yt,ht,m,l),Mt=new xS(R,ht,Be),Pt=new AS(B,en,Be,yt),K=new EM(B,_e,en),ut=new GM(B,_e,en),en.programs=st.programs,R.capabilities=Be,R.extensions=_e,R.properties=Qt,R.renderLists=Tt,R.shadowMap=Mt,R.state=yt,R.info=en}g!==ri&&(P=new qM(g,e.width,e.height,o,s,r));let ct=new kd(R,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=_e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=_e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Rt},this.setPixelRatio=function(A){A===void 0||A===Rt||(Rt=A,this.setSize(Bt,qt,!1))},this.getSize=function(A){return A.set(Bt,qt)},this.setSize=function(A,F,Y=!0){if(ct.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=A,qt=F,e.width=Math.floor(A*Rt),e.height=Math.floor(F*Rt),Y===!0&&(e.style.width=A+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Bt*Rt,qt*Rt).floor()},this.setDrawingBufferSize=function(A,F,Y){Bt=A,qt=F,Rt=Y,e.width=Math.floor(A*Y),e.height=Math.floor(F*Y),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(g===ri){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(St)},this.getViewport=function(A){return A.copy(jt)},this.setViewport=function(A,F,Y,V){A.isVector4?jt.set(A.x,A.y,A.z,A.w):jt.set(A,F,Y,V),yt.viewport(St.copy(jt).multiplyScalar(Ie()).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,F,Y,V){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,F,Y,V),yt.scissor(Nt.copy(de).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(A){yt.setScissorTest(Ce=A)},this.setOpaqueSort=function(A){Zt=A},this.setTransparentSort=function(A){He=A},this.getClearColor=function(A){return A.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Y=!0){let V=0;if(A){let C=!1;if(at!==null){let U=at.texture.format;C=p.has(U)}if(C){let U=at.texture.type,k=_.has(U),Q=zt.getClearColor(),it=zt.getClearAlpha(),bt=Q.r,Jt=Q.g,pe=Q.b;k?(v[0]=bt,v[1]=Jt,v[2]=pe,v[3]=it,B.clearBufferuiv(B.COLOR,0,v)):(w[0]=bt,w[1]=Jt,w[2]=pe,w[3]=it,B.clearBufferiv(B.COLOR,0,w))}else V|=B.COLOR_BUFFER_BIT}F&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",X,!1),P!==null&&P.dispose(),zt.dispose(),Tt.dispose(),et.dispose(),se.dispose(),Qt.dispose(),I.dispose(),ht.dispose(),$.dispose(),At.dispose(),Pt.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ka),ct.removeEventListener("sessionend",Xt),_s.stop()};function Kt(A){A.preventDefault(),_d("WebGLRenderer: Context Lost."),N=!0}function Gt(){_d("WebGLRenderer: Context Restored."),N=!1;let A=en.autoReset,F=Mt.enabled,Y=Mt.autoUpdate,V=Mt.needsUpdate,C=Mt.type;z(),en.autoReset=A,Mt.enabled=F,Mt.autoUpdate=Y,Mt.needsUpdate=V,Mt.type=C}function X(A){te("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function le(A){let F=A.target;F.removeEventListener("dispose",le),ye(F)}function ye(A){cn(A),Qt.remove(A)}function cn(A){let F=Qt.get(A).programs;F!==void 0&&(F.forEach(function(Y){st.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&st.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Y,V,C,U){F===null&&(F=ge);let k=C.isMesh&&C.matrixWorld.determinantAffine()<0,Q=nf(A,F,Y,V,C);yt.setMaterial(V,k);let it=Y.index,bt=1;if(V.wireframe===!0){if(it=$.getWireframeAttribute(Y),it===void 0)return;bt=2}let Jt=Y.drawRange,pe=Y.attributes.position,Wt=Jt.start*bt,Se=(Jt.start+Jt.count)*bt;U!==null&&(Wt=Math.max(Wt,U.start*bt),Se=Math.min(Se,(U.start+U.count)*bt)),it!==null?(Wt=Math.max(Wt,0),Se=Math.min(Se,it.count)):pe!=null&&(Wt=Math.max(Wt,0),Se=Math.min(Se,pe.count));let hn=Se-Wt;if(hn<0||hn===1/0)return;At.setup(C,V,Q,Y,it);let qe,We=K;if(it!==null&&(qe=T.get(it),We=ut,We.setIndex(qe)),C.isMesh)V.wireframe===!0?(yt.setLineWidth(V.wireframeLinewidth*Ie()),We.setMode(B.LINES)):We.setMode(B.TRIANGLES);else if(C.isLine){let Nn=V.linewidth;Nn===void 0&&(Nn=1),yt.setLineWidth(Nn*Ie()),C.isLineSegments?We.setMode(B.LINES):C.isLineLoop?We.setMode(B.LINE_LOOP):We.setMode(B.LINE_STRIP)}else C.isPoints?We.setMode(B.POINTS):C.isSprite&&We.setMode(B.TRIANGLES);if(C.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))We.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{let Nn=C._multiDrawStarts,Vt=C._multiDrawCounts,Zn=C._multiDrawCount,Fe=it?T.get(it).bytesPerElement:1,fr=Qt.get(V).currentProgram.getUniforms();for(let Un=0;Un<Zn;Un++)fr.setValue(B,"_gl_DrawID",Un),We.render(Nn[Un]/Fe,Vt[Un])}else if(C.isInstancedMesh)We.renderInstances(Wt,hn,C.count);else if(Y.isInstancedBufferGeometry){let Nn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Vt=Math.min(Y.instanceCount,Nn);We.renderInstances(Wt,hn,Vt)}else We.render(Wt,hn)};function kl(A,F,Y,V){G!==null&&A.isNodeMaterial&&G.setObject(V,A),mt===!0&&nt.setState(A,Y,!1),A.transparent===!0&&A.side===si&&A.forceSinglePass===!1?(A.side=ti,A.needsUpdate=!0,Bs(A,F,V),A.side=js,A.needsUpdate=!0,Bs(A,F,V),A.side=si):Bs(A,F,V)}this.compile=function(A,F,Y=null){Y===null&&(Y=A),G!==null&&G.renderStart(A,F,Y),y=et.get(Y),y.init(F),S.push(y),Y.traverseVisible(function(C){C.isLight&&C.layers.test(F.layers)&&(y.pushLight(C),C.castShadow&&y.pushShadow(C))}),A!==Y&&A.traverseVisible(function(C){C.isLight&&C.layers.test(F.layers)&&(y.pushLight(C),C.castShadow&&y.pushShadow(C))}),y.setupLights(),G!==null&&G.updateLights(y.state.lightsArray),Ot=this.localClippingEnabled,mt=nt.init(this.clippingPlanes,Ot),mt===!0&&nt.setGlobalState(this.clippingPlanes,F),G!==null&&Mt.render(y.state.shadowsArray,Y,F);let V=new Set;return A.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;let U=C.material;if(U)if(Array.isArray(U))for(let k=0;k<U.length;k++){let Q=U[k];kl(Q,Y,F,C),V.add(Q)}else kl(U,Y,F,C),V.add(U)}),y=S.pop(),G!==null&&G.renderEnd(),V},this.compileAsync=function(A,F,Y=null){let V=this.compile(A,F,Y);return new Promise(C=>{function U(){if(V.forEach(function(k){let it=Qt.get(k).currentProgram;(it===void 0||it.isReady())&&V.delete(k)}),V.size===0){C(A);return}setTimeout(U,10)}_e.get("KHR_parallel_shader_compile")!==null?U():setTimeout(U,10)})};let Dn=null;function zl(A){Dn&&Dn(A)}function Ka(){_s.stop()}function Xt(){_s.start()}let _s=new sg;_s.setAnimationLoop(zl),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(A){Dn=A,ct.setAnimationLoop(A),A===null?_s.stop():_s.start()},ct.addEventListener("sessionstart",Ka),ct.addEventListener("sessionend",Xt),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(A,F);let Y=ct.enabled===!0&&ct.isPresenting===!0,V=P!==null&&(at===null||Y)&&P.begin(R,at);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,at),y=et.get(A,S.length),y.init(F),y.state.textureUnits=se.getTextureUnits(),S.push(y),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?vt.setFromArrayCamera(F):rt.setFromProjectionMatrix(wt,wi,F.reversedDepth),Ot=this.localClippingEnabled,mt=nt.init(this.clippingPlanes,Ot),E=Tt.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let k=R.xr.getDepthSensingMesh();k!==null&&Jr(k,F,-1/0,R.sortObjects)}Jr(A,F,0,R.sortObjects),E.finish(),G!==null&&G.updateLights(y.state.lightsArray),R.sortObjects===!0&&E.sort(Zt,He),be=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,be&&zt.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),mt===!0&&nt.beginShadows();let C=y.state.shadowsArray;if(Mt.render(C,A,F),mt===!0&&nt.endShadows(),(V&&P.hasRenderPass())===!1){let k=E.opaque,Q=E.transmissive;if(y.setupLights(),F.isArrayCamera){let it=F.cameras;if(Q.length>0)for(let bt=0,Jt=it.length;bt<Jt;bt++){let pe=it[bt];to(k,Q,A,pe)}be&&zt.render(A);for(let bt=0,Jt=it.length;bt<Jt;bt++){let pe=it[bt];Gl(E,A,pe,pe.viewport)}}else Q.length>0&&to(k,Q,A,F),be&&zt.render(A),Gl(E,A,F)}at!==null&&q===0&&(se.updateMultisampleRenderTarget(at),se.updateRenderTargetMipmap(at)),V&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),At.resetDefaultState(),J=-1,ot=null,S.pop(),S.length>0?(y=S[S.length-1],se.setTextureUnits(y.state.textureUnits),mt===!0&&nt.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,G!==null&&G.renderEnd()};function Jr(A,F,Y,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let k=F.isArrayCamera?vt:rt;if(!A.frustumCulled||A.intersectsFrustum(k)){V&&$t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);let Q=ht.update(A),it=A.material;it.visible&&E.push(A,Q,it,Y,$t.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let k=F.isArrayCamera?vt:rt;if(!A.frustumCulled||A.intersectsFrustum(k)){let Q=ht.update(A),it=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$t.copy(A.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),$t.copy(Q.boundingSphere.center)),$t.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(it)){let bt=Q.groups;for(let Jt=0,pe=bt.length;Jt<pe;Jt++){let Wt=bt[Jt],Se=it[Wt.materialIndex];Se&&Se.visible&&E.push(A,Q,Se,Y,$t.z,Wt,F)}}else it.visible&&E.push(A,Q,it,Y,$t.z,null,F)}}}let U=A.children;for(let k=0,Q=U.length;k<Q;k++)Jr(U[k],F,Y,V)}function Gl(A,F,Y,V){let{opaque:C,transmissive:U,transparent:k}=A;y.setupLightsView(Y),mt===!0&&nt.setGlobalState(R.clippingPlanes,Y),V&&yt.viewport(St.copy(V)),C.length>0&&jr(C,F,Y),U.length>0&&jr(U,F,Y),k.length>0&&jr(k,F,Y),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function to(A,F,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Wt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new fi(1,1,{generateMipmaps:!0,type:Wt?Hi:ri,minFilter:Ir,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let U=y.state.transmissionRenderTarget[V.id],k=V.viewport||St;U.setSize(k.z*R.transmissionResolutionScale,k.w*R.transmissionResolutionScale);let Q=R.getRenderTarget(),it=R.getActiveCubeFace(),bt=R.getActiveMipmapLevel();R.setRenderTarget(U),R.getClearColor(tt),Ct=R.getClearAlpha(),Ct<1&&R.setClearColor(16777215,.5),R.clear(),be&&zt.render(Y);let Jt=R.toneMapping;R.toneMapping=ss;let pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),mt===!0&&nt.setGlobalState(R.clippingPlanes,V),jr(A,Y,V),se.updateMultisampleRenderTarget(U),se.updateRenderTargetMipmap(U),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Se=0,hn=F.length;Se<hn;Se++){let qe=F[Se],{object:We,geometry:Nn,material:Vt,group:Zn}=qe;if(Vt.side===si&&We.layers.test(V.layers)){let Fe=Vt.side;Vt.side=ti,Vt.needsUpdate=!0,Vl(We,Y,V,Nn,Vt,Zn),Vt.side=Fe,Vt.needsUpdate=!0,Wt=!0}}Wt===!0&&(se.updateMultisampleRenderTarget(U),se.updateRenderTargetMipmap(U))}R.setRenderTarget(Q,it,bt),R.setClearColor(tt,Ct),pe!==void 0&&(V.viewport=pe),R.toneMapping=Jt}function jr(A,F,Y){let V=F.isScene===!0?F.overrideMaterial:null;for(let C=0,U=A.length;C<U;C++){let k=A[C],{object:Q,geometry:it,group:bt}=k,Jt=k.material;Jt.allowOverride===!0&&V!==null&&(Jt=V),Q.layers.test(Y.layers)&&Vl(Q,F,Y,it,Jt,bt)}}function Vl(A,F,Y,V,C,U){G!==null&&C.isNodeMaterial&&G.setObject(A,C),A.onBeforeRender(R,F,Y,V,C,U),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),C.onBeforeRender(R,F,Y,V,A,U),C.transparent===!0&&C.side===si&&C.forceSinglePass===!1?(C.side=ti,C.needsUpdate=!0,R.renderBufferDirect(Y,F,V,C,A,U),C.side=js,C.needsUpdate=!0,R.renderBufferDirect(Y,F,V,C,A,U),C.side=si):R.renderBufferDirect(Y,F,V,C,A,U),A.onAfterRender(R,F,Y,V,C,U)}function Hl(A){let F=0;for(let Y of A)Y.texture!==null&&F++;return F}function Bs(A,F,Y){F.isScene!==!0&&(F=ge);let V=Qt.get(A),C=y.state.lights,U=y.state.shadowsArray,k=C.state.version,Q=st.getParameters(A,C.state,U,F,Y,y.state.lightProbeGridArray),it=st.getProgramCacheKey(Q),bt=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=I.get(A.envMap||V.environment,Jt),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,bt===void 0&&(A.addEventListener("dispose",le),bt=new Map,V.programs=bt,V.programVariants=new Map);let pe=bt.get(it);if(pe!==void 0){if(V.currentProgram===pe&&V.lightsStateVersion===k)return ql(A,Q),pe}else Q.uniforms=st.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,Y,Q),A.onBeforeCompile(Q,R),pe=st.acquireProgram(Q,it),bt.set(it,pe),V.uniforms=Q.uniforms;let Wt=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=nt.uniform),ql(A,Q),V.needsLights=eo(A),V.lightsStateVersion=k,V.needsLights&&(Wt.ambientLightColor.value=C.state.ambient,Wt.sunLights.value=C.state.sun,Wt.sunLightShadows.value=C.state.sunShadow,Wt.directionalLights.value=C.state.directional,Wt.directionalLightShadows.value=C.state.directionalShadow,Wt.spotLights.value=C.state.spot,Wt.spotLightShadows.value=C.state.spotShadow,Wt.rectAreaLights.value=C.state.rectArea,Wt.ltc_1.value=C.state.rectAreaLTC1,Wt.ltc_2.value=C.state.rectAreaLTC2,Wt.pointLights.value=C.state.point,Wt.pointLightShadows.value=C.state.pointShadow,Wt.hemisphereLights.value=C.state.hemi,Wt.sunShadowMatrix.value=C.state.sunShadowMatrix,Wt.sunShadowCascade.value=C.state.sunShadowCascade,Wt.directionalShadowMatrix.value=C.state.directionalShadowMatrix,Wt.spotLightMatrix.value=C.state.spotLightMatrix,Wt.spotLightMap.value=C.state.spotLightMap,Wt.pointShadowMatrix.value=C.state.pointShadowMatrix),V.numLightProbeGrids=Hl(y.state.lightProbeGridArray),V.currentProgram=pe,V.uniformsList=null,pe}function Wl(A,F,Y,V,C){let U=Qt.get(A),k=U.currentProgram.id+","+V+","+C,Q=U.programVariants.get(k);return Q===void 0?(Q=Bs(A,F,Y),U.programVariants.set(k,Q)):(U.currentProgram=Q,U.uniformsList=null,U.outputColorSpace=V,U.toneMapping=C),Q}function $l(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ra.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function ql(A,F){let Y=Qt.get(A);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function nf(A,F,Y,V,C){F.isScene!==!0&&(F=ge),se.resetTextureUnits();let U=F.fog,k=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Q=at===null?R.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Re.workingColorSpace,it=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,bt=I.get(V.envMap||k,it),Jt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Wt=!!Y.morphAttributes.position,Se=!!Y.morphAttributes.normal,hn=!!Y.morphAttributes.color,qe=ss;V.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(qe=R.toneMapping);let We=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Nn=We!==void 0?We.length:0,Vt=Qt.get(V),Zn=y.state.lights;if(mt===!0&&(Ot===!0||A!==ot)){let Je=A===ot&&V.id===J;nt.setState(V,A,Je)}let Fe=!1,fr=!1;V.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Zn.state.version||C.isBatchedMesh&&Vt.batching===!1||!C.isBatchedMesh&&Vt.batching===!0||C.isBatchedMesh&&Vt.batchingColor===!0&&C._colorsTexture===null||C.isBatchedMesh&&Vt.batchingColor===!1&&C._colorsTexture!==null||C.isInstancedMesh&&Vt.instancing===!1||!C.isInstancedMesh&&Vt.instancing===!0||C.isSkinnedMesh&&Vt.skinning===!1||!C.isSkinnedMesh&&Vt.skinning===!0||C.isInstancedMesh&&Vt.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&Vt.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&Vt.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&Vt.instancingMorph===!1&&C.morphTexture!==null||Vt.envMap!==bt||V.fog===!0&&Vt.fog!==U||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==nt.numPlanes||Vt.numIntersection!==nt.numIntersection)||Vt.vertexAlphas!==Jt||Vt.vertexTangents!==pe||Vt.morphTargets!==Wt||Vt.morphNormals!==Se||Vt.morphColors!==hn||Vt.morphTargetsCount!==Nn||Vt.numLightProbeGrids!==Hl(y.state.lightProbeGridArray)?Fe=!0:(Vt.outputColorSpace!==Q||Vt.toneMapping!==qe)&&(fr=!0):(Fe=!0,Vt.__version=V.version);let Un=Vt.currentProgram;(Fe===!0||fr===!0)&&(Un=fr===!0?Wl(V,F,C,Q,qe):Bs(V,F,C),G&&V.isNodeMaterial&&G.onUpdateProgram(V,Un,Vt));let Zl=!1,ks=!1,dr=!1,De=Un.getUniforms(),Tn=Vt.uniforms;if(yt.useProgram(Un.program)&&(Zl=!0,ks=!0,dr=!0),V.id!==J&&(J=V.id,ks=!0),Zl||ot!==A){yt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),De.setValue(B,"projectionMatrix",A.projectionMatrix),De.setValue(B,"viewMatrix",A.matrixWorldInverse);let vn=De.map.cameraPosition;vn!==void 0&&vn.setValue(B,oe.setFromMatrixPosition(A.matrixWorld)),Be.logarithmicDepthBuffer&&De.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&De.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),ot!==A&&(ot=A,ks=!0,dr=!0)}if(Vt.needsLights&&(Zn.state.sunShadowMap.length>0&&De.setValue(B,"sunShadowMap",Zn.state.sunShadowMap,se),Zn.state.directionalShadowMap.length>0&&De.setValue(B,"directionalShadowMap",Zn.state.directionalShadowMap,se),Zn.state.spotShadowMap.length>0&&De.setValue(B,"spotShadowMap",Zn.state.spotShadowMap,se),Zn.state.pointShadowMap.length>0&&De.setValue(B,"pointShadowMap",Zn.state.pointShadowMap,se)),C.isSkinnedMesh){De.setOptional(B,C,"bindMatrix"),De.setOptional(B,C,"bindMatrixInverse");let Je=C.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),De.setValue(B,"boneTexture",Je.boneTexture,se))}C.isBatchedMesh&&(De.setOptional(B,C,"batchingTexture"),De.setValue(B,"batchingTexture",C._matricesTexture,se),De.setOptional(B,C,"batchingIdTexture"),De.setValue(B,"batchingIdTexture",C._indirectTexture,se),De.setOptional(B,C,"batchingColorTexture"),C._colorsTexture!==null&&De.setValue(B,"batchingColorTexture",C._colorsTexture,se));let Fi=Y.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&L.update(C,Y,Un),(ks||Vt.receiveShadow!==C.receiveShadow)&&(Vt.receiveShadow=C.receiveShadow,De.setValue(B,"receiveShadow",C.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=CS()),ks){if(De.setValue(B,"toneMappingExposure",R.toneMappingExposure),Vt.needsLights&&Xl(Tn,dr),U&&V.fog===!0&&xt.refreshFogUniforms(Tn,U),xt.refreshMaterialUniforms(Tn,V,Rt,qt,y.state.transmissionRenderTarget[A.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Je=b,vn=0;for(let Zi of y.state.lightProbeGridArray)Zi.texture!==null&&(Je.textures[vn]=Zi.texture,Je.min[vn]=Zi.boundingBox.min,Je.max[vn]=Zi.boundingBox.max,Je.resolution[vn]=Zi.resolution,Je.intensity[vn]=Zi.intensity,vn++);for(let Zi in Je)Je[Zi].length=vn;Tn.probesSH.value=Je.textures,Tn.probesMin.value=Je.min,Tn.probesMax.value=Je.max,Tn.probesResolution.value=Je.resolution,Tn.probesIntensity.value=Je.intensity}Ra.upload(B,$l(Vt),Tn,se)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ra.upload(B,$l(Vt),Tn,se),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&De.setValue(B,"center",C.center),De.setValue(B,"modelViewMatrix",C.modelViewMatrix),De.setValue(B,"normalMatrix",C.normalMatrix),De.setValue(B,"modelMatrix",C.matrixWorld),V.uniformsGroups!==void 0){let Je=V.uniformsGroups;for(let vn=0,Zi=Je.length;vn<Zi;vn++){let i0=Je[vn];Pt.update(i0,Un),Pt.bind(i0,Un)}}return Un}function Xl(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function eo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(A,F,Y){let V=Qt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Qt.get(A.texture).__webglTexture=F,Qt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Y=Qt.get(A);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Y=0){at=A,j=F,q=Y;let V=null,C=!1,U=!1;if(A){let Q=Qt.get(A);if(Q.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(B.FRAMEBUFFER,Q.__webglFramebuffer),St.copy(A.viewport),Nt.copy(A.scissor),ie=A.scissorTest,yt.viewport(St),yt.scissor(Nt),yt.setScissorTest(ie),J=-1;return}else if(Q.__webglFramebuffer===void 0)se.setupRenderTarget(A);else if(Q.__hasExternalTextures)se.rebindTextures(A,Qt.get(A.texture).__webglTexture,Qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Jt=A.depthTexture;if(Q.__boundDepthTexture!==Jt){if(Jt!==null&&Qt.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(A)}}let it=A.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(U=!0);let bt=Qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(bt[F])?V=bt[F][Y]:V=bt[F],C=!0):A.samples>0&&se.useMultisampledRTT(A)===!1?V=Qt.get(A).__webglMultisampledFramebuffer:Array.isArray(bt)?V=bt[Y]:V=bt,St.copy(A.viewport),Nt.copy(A.scissor),ie=A.scissorTest}else St.copy(jt).multiplyScalar(Rt).round(),Nt.copy(de).multiplyScalar(Rt).round(),ie=Ce;if(Y!==0&&(V=O),yt.bindFramebuffer(B.FRAMEBUFFER,V)&&yt.drawBuffers(A,V),yt.viewport(St),yt.scissor(Nt),yt.setScissorTest(ie),C){let Q=Qt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Q.__webglTexture,Y)}else if(U){let Q=F;for(let it=0;it<A.textures.length;it++){let bt=Qt.get(A.textures[it]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+it,bt.__webglTexture,Y,Q)}}else if(A!==null&&Y!==0){let Q=Qt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Q.__webglTexture,Y)}J=-1};function Yl(A){let F=Qt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Be.textureFormatReadable(A.format),F.__typeReadable=Be.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Y,V,C,U,k,Q=0){if(!(A&&A.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=Qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&k!==void 0&&(it=it[k]),Array.isArray(it)&&(it=it[0]),it){let bt=yt.getBoundFramebuffer(B.READ_FRAMEBUFFER);yt.bindFramebuffer(B.READ_FRAMEBUFFER,it);try{let Jt=A.textures[Q],pe=Jt.format,Wt=Jt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Q);let Se=Yl(Jt);if(Se.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&Y>=0&&Y<=A.height-C&&B.readPixels(F,Y,V,C,pt.convert(pe),pt.convert(Wt),U)}finally{yt.bindFramebuffer(B.READ_FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(A,F,Y,V,C,U,k,Q=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=Qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&k!==void 0&&(it=it[k]),Array.isArray(it)&&(it=it[0]),it)if(F>=0&&F<=A.width-V&&Y>=0&&Y<=A.height-C){let bt=yt.getBoundFramebuffer(B.READ_FRAMEBUFFER);yt.bindFramebuffer(B.READ_FRAMEBUFFER,it);let Jt=A.textures[Q],pe=Jt.format,Wt=Jt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Q);let Se=Yl(Jt);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,hn),B.bufferData(B.PIXEL_PACK_BUFFER,U.byteLength,B.STREAM_READ),B.readPixels(F,Y,V,C,pt.convert(pe),pt.convert(Wt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(B.READ_FRAMEBUFFER,bt);let qe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Em(B,qe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,hn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,U),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(hn),B.deleteSync(qe),U}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Y=0){let V=Math.pow(2,-Y),C=Math.floor(A.image.width*V),U=Math.floor(A.image.height*V),k=F!==null?F.x:0,Q=F!==null?F.y:0;se.setTexture2D(A,0),yt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,k,Q,C,U),yt.unbindTexture()},this.copyTextureToTexture=function(A,F,Y=null,V=null,C=0,U=0){let k,Q,it,bt,Jt,pe,Wt,Se,hn,qe=A.isCompressedTexture?A.mipmaps[U]:A.image;if(Y!==null)k=Y.max.x-Y.min.x,Q=Y.max.y-Y.min.y,it=Y.isBox3?Y.max.z-Y.min.z:1,bt=Y.min.x,Jt=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{let De=Math.pow(2,-C);k=Math.floor(A.width*De),Q=Math.floor(A.height*De),A.isDataArrayTexture?it=qe.depth:A.isData3DTexture?it=Math.floor(qe.depth*De):it=1,bt=0,Jt=0,pe=0}V!==null?(Wt=V.x,Se=V.y,hn=V.z):(Wt=0,Se=0,hn=0);let We=pt.convert(F.format),Nn=pt.convert(F.type),Vt;F.isData3DTexture?(se.setTexture3D(F,0),Vt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(se.setTexture2DArray(F,0),Vt=B.TEXTURE_2D_ARRAY):(se.setTexture2D(F,0),Vt=B.TEXTURE_2D),yt.activeTexture(B.TEXTURE0),yt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),yt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),yt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Zn=yt.getParameter(B.UNPACK_ROW_LENGTH),Fe=yt.getParameter(B.UNPACK_IMAGE_HEIGHT),fr=yt.getParameter(B.UNPACK_SKIP_PIXELS),Un=yt.getParameter(B.UNPACK_SKIP_ROWS),Zl=yt.getParameter(B.UNPACK_SKIP_IMAGES);yt.pixelStorei(B.UNPACK_ROW_LENGTH,qe.width),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qe.height),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,bt),yt.pixelStorei(B.UNPACK_SKIP_ROWS,Jt),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,pe);let ks=A.isDataArrayTexture||A.isData3DTexture,dr=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let De=Qt.get(A),Tn=Qt.get(F),Fi=Qt.get(De.__renderTarget),Je=Qt.get(Tn.__renderTarget);yt.bindFramebuffer(B.READ_FRAMEBUFFER,Fi.__webglFramebuffer),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let vn=0;vn<it;vn++)ks&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.get(A).__webglTexture,C,pe+vn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Qt.get(F).__webglTexture,U,hn+vn)),B.blitFramebuffer(bt,Jt,bt+k,Jt+Q,Wt,Se,Wt+k,Se+Q,B.DEPTH_BUFFER_BIT,B.NEAREST);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(C!==0||A.isRenderTargetTexture||Qt.has(A)){let De=Qt.get(A),Tn=Qt.get(F);yt.bindFramebuffer(B.READ_FRAMEBUFFER,H),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let Fi=0;Fi<it;Fi++)ks?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.__webglTexture,C,pe+Fi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,De.__webglTexture,C),dr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tn.__webglTexture,U,hn+Fi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tn.__webglTexture,U),C!==0?B.blitFramebuffer(bt,Jt,bt+k,Jt+Q,Wt,Se,Wt+k,Se+Q,B.COLOR_BUFFER_BIT,B.NEAREST):dr?B.copyTexSubImage3D(Vt,U,Wt,Se,hn+Fi,bt,Jt,k,Q):B.copyTexSubImage2D(Vt,U,Wt,Se,bt,Jt,k,Q);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else dr?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Vt,U,Wt,Se,hn,k,Q,it,We,Nn,qe.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Vt,U,Wt,Se,hn,qe.width,qe.height,it,We,qe.data):B.texSubImage3D(Vt,U,Wt,Se,hn,k,Q,it,We,Nn,qe):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,U,Wt,Se,k,Q,We,Nn,qe.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,U,Wt,Se,qe.width,qe.height,We,qe.data):B.texSubImage2D(B.TEXTURE_2D,U,Wt,Se,k,Q,We,Nn,qe);yt.pixelStorei(B.UNPACK_ROW_LENGTH,Zn),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Fe),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,fr),yt.pixelStorei(B.UNPACK_SKIP_ROWS,Un),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,Zl),U===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Vt),yt.unbindTexture()},this.initRenderTarget=function(A){Qt.get(A).__webglFramebuffer===void 0&&se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?se.setTextureCube(A,0):A.isData3DTexture?se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?se.setTexture2DArray(A,0):se.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){j=0,q=0,at=null,yt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var hu=new ue,mg=new Pe,gg=new Pn,uu=new di,_g=new D,zd=new D,fe=(n,t,e)=>{let[i,s]=String(n).split("!");return"#"+new ue(i).lerp(new ue(String(t).split("!")[0]),e).getHexString()+(s?"!"+s:"")},Gd={value:0},Ue=class{constructor(){this.g=[]}add(t,e,i=[0,0,0],s=[0,0,0],r=1){return uu.set(s[0],s[1],s[2]),gg.setFromEuler(uu),_g.set(...i),Array.isArray(r)?zd.set(...r):zd.set(r,r,r),mg.compose(_g,gg,zd),this.addM(t,e,mg)}addM(t,e,i){return this.g.push([t,e,i.clone()]),this}kit(t,e=[0,0,0],i=[0,0,0],s=1){uu.set(i[0],i[1],i[2]);let r=new Pn().setFromEuler(uu),a=new Pe().compose(new D(...e),r,Array.isArray(s)?new D(...s):new D(s,s,s));for(let[o,l,c]of t.g)this.g.push([o,l,new Pe().multiplyMatrices(a,c)]);return this}build(){let t=0,e=0;for(let[d]of this.g)t+=d.attributes.position.count,e+=d.index?d.index.count:d.attributes.position.count;let i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t),o=new Uint32Array(e),l=0,c=0,h=new D,u=new re;for(let[d,m,g]of this.g){let p=d.attributes.position,_=d.attributes.normal;u.getNormalMatrix(g);let v=typeof m=="function",w=0,b=x=>{let[S,P]=String(x).split("!");hu.set(S),w=+P||0};v||b(m);let E=g.determinant()<0;for(let x=0;x<p.count;x++){let S=(l+x)*3;h.fromBufferAttribute(p,x).applyMatrix4(g),i[S]=h.x,i[S+1]=h.y,i[S+2]=h.z,v&&b(m(h.x,h.y,h.z)),a[l+x]=w,h.fromBufferAttribute(_,x).applyMatrix3(u).normalize(),s[S]=h.x,s[S+1]=h.y,s[S+2]=h.z,r[S]=hu.r,r[S+1]=hu.g,r[S+2]=hu.b}let y=d.index?d.index.count:p.count;for(let x=0;x<y;x++){let S=E?x-x%3+[0,2,1][x%3]:x;o[c+x]=l+(d.index?d.index.getX(S):S)}l+=p.count,c+=y}let f=new Ye;return f.setAttribute("position",new _n(i,3)),f.setAttribute("normal",new _n(s,3)),f.setAttribute("color",new _n(r,3)),f.setAttribute("aGl",new _n(a,1)),f.setIndex(new _n(o,1)),f}},M={s:new wr(1,20,14),sl:new wr(1,10,8),ico:new Do(1,1),half:new wr(1,20,10,0,Math.PI*2,0,Math.PI/2),b:new qs(1,1,1),c:new Kn(1,1,1,20),c6:new Kn(1,1,1,6),k:new pi(1,1,16),k4:new pi(1,1,4),tap:new Kn(.7,1,1,20),t:new ii(1,.16,10,32),tt:new ii(1,.07,8,40),sq:new ii(1.15,.15,8,4).rotateZ(Math.PI/4),arcT:new ii(1,.08,8,24,Math.PI),arc:new ii(1,.2,8,18,Math.PI),oct:new No(1,0),d:new Gi(1,24)},xg=(n,t=.3,e=.08)=>{let i=new br(n.map(r=>new gt(...r))),s=new ba(i,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2,steps:1});return s.translate(0,0,-t/2),s},RS=(n=5,t=.45)=>{let e=[];for(let i=0;i<n*2;i++){let s=i*Math.PI/n,r=i%2?t:1;e.push([Math.sin(s)*r,Math.cos(s)*r])}return e};M.star=xg(RS());var IS=()=>{let n=[];for(let t=0;t<32;t++){let e=t/32*Math.PI*2;n.push([Math.pow(Math.sin(e),3),(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e))/16])}return n.reverse()};M.heart=xg(IS());function lt(n,t,e,i=.08){let s=new br,r=n/2-i,a=t/2-i;s.absarc(r,a,i,0,Math.PI/2),s.absarc(-r,a,i,Math.PI/2,Math.PI),s.absarc(-r,-a,i,Math.PI,Math.PI*1.5),s.absarc(r,-a,i,Math.PI*1.5,Math.PI*2);let o=Math.min(i,e/2-.001)*.8,l=new ba(s,{depth:e-2*o,bevelEnabled:!0,bevelSize:.001,bevelThickness:o,bevelSegments:3,curveSegments:5});return l.translate(0,0,-(e-2*o)/2),l}var ai=new Xs({vertexColors:!0,roughness:.62,metalness:0});ai.onBeforeCompile=n=>{n.uniforms.gT=Gd,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aGl;varying float vGl;varying vec3 vOp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGl=aGl;vOp=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float gT;varying float vGl;varying vec3 vOp;
vec3 rbw(float h){return clamp(abs(fract(h+vec3(0.,.6667,.3333))*6.-3.)-1.,0.,1.);}`).replace("#include <color_fragment>",`#include <color_fragment>
if(vGl>1.5&&vGl<4.5){vec3 r=rbw(vOp.y*.8+vOp.x*.25+gT*.1);r=mix(vec3(1.),r*r,vGl>3.5?.5:.88);diffuseColor.rgb*=r;}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vGl>.5&&vGl<4.5&&(vGl<1.5||vGl>2.5)){vec3 q=vOp*24.;vec3 ce=floor(q);float h=fract(sin(dot(ce,vec3(12.9898,78.233,37.719)))*43758.5453);float tw=max(0.,sin(gT*(2.+h*4.)+h*40.));totalEmissiveRadiance+=vec3(1.,.96,.82)*step(.66,h)*smoothstep(.5,.12,length(fract(q)-.5))*tw*1.5;totalEmissiveRadiance+=diffuseColor.rgb*.12;}`).replace("#include <opaque_fragment>",`if(vGl>4.5)outgoingLight=diffuseColor.rgb;
#include <opaque_fragment>`)};var vg=new Gn({vertexColors:!0});function $i(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var on=["#ff6b6b","#ff9a3d","#ffcf4a","#a5d94f","#3fb872","#2fc4b2","#4aa8ff","#4b6bff","#8a63f2","#c77dff","#ff7ac2","#b07a4f","#f4efe6","#8d97a8","#33384d","#ffc42e!1","#d5deee!1","#ff6fbf!1","#2fd3c0!1","#9a6bff!1","#ffffff!2","#ffffff!3","#ffffff!4"],dn="#ffffff",Hn="#232338",La={b:{n:6},p:{n:7,c:"pc"},e:{n:6},m:{n:6},t:{n:9,c:"tc"},w:{n:8,c:"wc"},h:{n:9,c:"hc"},g:{n:5,c:"gc"},n:{n:5,c:"nc"},k:{n:6,c:"kc"},d:{n:8,c:"dc"},r:{n:13,c:"rc"}},Hd=["b","c","p","pc","e","m","t","tc","w","wc","h","hc","g","gc","n","nc","k","kc","d","dc","r","rc"],bg=n=>La[n]?La[n].n:on.length,fu=n=>Hd.map(t=>n[t]|0).join("."),Na=n=>{let t=String(n||"").split("."),e={};return Hd.forEach((i,s)=>{let r=parseInt(t[s])||0;e[i]=Math.min(Math.max(r,0),bg(i)-1)}),e};function du(n=Math.random){let t=i=>Math.floor(n()*i),e={};Hd.forEach(i=>e[i]=t(bg(i)));for(let i of["g","n","k","d","p"])n()<.68&&(e[i]=0);return n()<.55&&(e.h=0),e.h&&(e.t=0),e.w===7&&(e.w=0),[5,6,7].includes(e.t)&&(e.t=0),(n()<.35||e.h)&&(e.r=0),e}var PS=[{H:1.2,lo:.56,hi:.36,p:2.4,q:2,sq:2},{H:1.08,lo:.56,hi:.56,p:2,q:2,sq:2},{H:1.12,lo:.5,hi:.5,p:7,q:3,sq:5},{H:1.25,lo:.34,hi:.58,p:2.3,q:2,sq:2},{H:1.5,lo:.5,hi:.27,p:3,q:2,sq:2},{H:1,lo:.64,hi:.5,p:3,q:2.4,sq:2.6}],_i=.13;function ls(n,t){let e=Math.abs(2*t-1);return(n.lo+(n.hi-n.lo)*t)*Math.pow(Math.max(0,1-Math.pow(e,n.p)),1/n.q)}function qi(n,t,e,i=0){let s=ls(n,t)+i,r=Math.sin(e),a=Math.cos(e),o=Math.pow(Math.pow(Math.abs(a),n.sq)+Math.pow(Math.abs(r),n.sq),-1/n.sq);return new D(s*o*r,_i+n.H*t,s*o*a)}function Sg(n,t,e,i){let r=qi(t,e,i+.01).sub(qi(t,e,i-.01)),a=qi(t,Math.min(e+.01,.995),i).sub(qi(t,Math.max(e-.01,.005),i)),o=new D().crossVectors(r,a).normalize(),l=qi(t,e,i);return o.x*l.x+o.z*l.z+o.y*(e-.5)*.2<0&&o.negate(),o}function fn(n,t,e,i,s={}){let r=s.rows||10,a=s.seg||28,o=s.a0??0,l=s.a1??Math.PI*2,c=l-o>6.28,h=[],u=[];for(let m=0;m<=r;m++){let g=t+(e-t)*m/r,p=(s.flare||0)*Math.pow(1-m/r,1.5);for(let _=0;_<(c?a:a+1);_++){let v=o+(l-o)*_/a,w=qi(n,Math.min(Math.max(g,.001),.999),v,i+p+(s.wave?Math.sin(v*s.wave)*p*.25:0));h.push(w.x,w.y-(s.drop||0)*(1-m/r),w.z)}}let f=c?a:a+1;for(let m=0;m<r;m++)for(let g=0;g<a;g++){let p=m*f+g,_=m*f+(g+1)%f,v=p+f,w=_+f;u.push(p,_,v,_,w,v)}if(s.cap){let m=f*(r+1);h.push(0,h[1],0,0,h[h.length-2],0);for(let g=0;g<a;g++){let p=(g+1)%f;u.push(m,p,g,m+1,r*f+g,r*f+p)}}let d=new Ye;if(d.setAttribute("position",new Me(h,3)),d.setIndex(u),d.computeVertexNormals(),s.two){let m=u.length;for(let g=0;g<m;g+=3)u.push(u[g],u[g+2],u[g+1]);d.setIndex(u)}return d}var yg=new D(0,0,1);function ce(n,t,e,i,s,r,a,o=0,l=0){let c=Sg(null,t,s,r),h=qi(t,s,r).addScaledVector(c,o),u=new Pn().setFromUnitVectors(yg,c);l&&u.multiply(new Pn().setFromAxisAngle(yg,l)),n.addM(e,i,new Pe().compose(h,u,Array.isArray(a)?new D(...a):new D(a,a,a)))}function LS(n,t,e){let s=t.hi<.3?.5:.38,r=t.hi<.3?.105:.13,a=(o,l,c)=>{ce(n,t,M.s,dn,l,o,[c,c*1.12,c*.55],0),ce(n,t,M.s,Hn,l-.004,o*.94,[c*.58,c*.66,c*.3],c*.38),ce(n,t,M.sl,dn,l+c*.28,o*.94+.05,c*.2,c*.66)};if(e===0)a(s,.67,r),a(-s,.67,r);else if(e===1)for(let o of[s,-s])ce(n,t,M.s,Hn,.67,o,[r*.62,r*.85,r*.35],0),ce(n,t,M.sl,dn,.67+.035,o+.05,r*.24,r*.3);else if(e===2)for(let o of[s,-s])ce(n,t,M.arc,Hn,.67,o,[r*.75,r*.8,r*.6],.01);else if(e===3)a(s*1.35,.67,r*.85),a(-s*1.35,.67,r*.85),a(0,.67+.07,r*.9);else if(e===4)for(let o of[s,-s])ce(n,t,M.s,dn,.67,o,[r*1.1,r*1.2,r*.5],0),ce(n,t,M.star,"#6a4bff",.67,o,r*.72,r*.5);else for(let o of[s,-s])a(o,.67,r),ce(n,t,M.b,Hn,.67+.13,o,[r*1.5,r*.3,r*.3],.02,o>0?-.25:.25)}function DS(n,t,e){e===0?ce(n,t,M.arc,Hn,.5+.02,0,[.12,.09,.09],.005,Math.PI):e===1?(ce(n,t,M.s,"#7a1f3a",.5,0,[.13,.1,.04],0),ce(n,t,M.s,"#ff8fa3",.5-.035,0,[.08,.045,.05],.005)):e===2?(ce(n,t,M.arc,Hn,.5+.02,0,[.13,.08,.09],.005,Math.PI),ce(n,t,M.b,dn,.5-.05,.03,[.07,.08,.04],.02)):e===3?(ce(n,t,M.arc,Hn,.5+.01,.16,[.075,.06,.07],.005,Math.PI),ce(n,t,M.arc,Hn,.5+.01,-.16,[.075,.06,.07],.005,Math.PI),ce(n,t,M.s,"#ff7a9a",.5+.045,0,[.045,.035,.03],.01)):e===4?ce(n,t,M.t,Hn,.5,0,[.055,.065,.1],0):(ce(n,t,M.arc,Hn,.5+.03,0,[.13,.08,.09],.005,Math.PI),ce(n,t,M.s,"#ff6f91",.5-.06,.09,[.05,.075,.03],.01));for(let s of[.62,-.62])ce(n,t,M.s,"#ff9bb0",.5+.05,t.hi<.3?s*1.2:s,[.07,.045,.015],0)}function NS(n,t,e,i,s){let r=_i+t.H,a=t.hi,o=fe(i,"#000000",.15);if(e===1)for(let l of[1,-1])n.add(M.s,s,[l*a*.42,r+.22,0],[0,0,-l*.18],[.1,.34,.07]),n.add(M.s,i,[l*a*.42,r+.22,.045],[0,0,-l*.18],[.055,.24,.04]);if(e===2)for(let l of[1,-1])n.add(M.k,s,[l*a*.62,r-.02,0],[0,0,-l*.35],[.16,.3,.1]),n.add(M.k,i,[l*a*.62,r-.03,.05],[0,0,-l*.35],[.09,.2,.07]);if(e===3)for(let l of[1,-1])n.add(M.c,Hn,[l*.16,r+.12,0],[0,0,-l*.4],[.02,.34,.02]),n.add(M.s,i,[l*.24,r+.32,0],[0,0,0],.085);if(e===4)for(let l of[1,-1])n.add(M.k,i,[l*a*.6,r+.03,0],[0,0,-l*.5],[.1,.3,.1]);if(e===5)for(let l=0;l<5;l++)n.add(M.s,l%2?o:i,[(l-2)*.11,r+.04-Math.abs(l-2)*.035,.05],[0,0,(2-l)*.3],[.1,.14,.13]);if(e===6)for(let l=0;l<6;l++)n.add(M.k,l%2?o:i,[0,r+.1-Math.pow(l-1.5,2)*.018,.2-l*.11],[-.15*l+.2,0,0],[.06,.34,.1]);if(e===7){for(let l of[1,-1])n.add(M.s,i,[l*(a+.2),r-.28,-.02],[0,0,l*.3],[.13,.24,.13]),n.add(M.s,o,[l*(a*.95),r-.16,0],[0,0,0],.07);n.add(M.half,i,[0,r-.26,-.03],[0,0,0],[a*.98,.33,a*.98])}if(e===8){n.add(M.c,"#3b8f4c",[0,r+.09,0],[0,0,.1],[.022,.22,.022]);for(let l of[1,-1])n.add(M.s,fe(i,"#4fc06a",.35),[l*.12,r+.22,0],[0,0,l*.5],[.15,.06,.09])}}function US(n,t,e,i,s){if(!e)return;let r=fe(i,"#000000",.16),a=fe(i,"#ffffff",.28),o=Math.max(ls(t,.84),.26),l=_i+t.H,c="#ffffff",h=(g,p,_,v=i,w=0)=>{s&&g>.84||ce(n,t,M.s,v,g,p,_,w)},u=(g,p,_,v,w=i,b)=>n.add(M.s,w,[g,p,_],b||[0,0,0],v),f=(g=.84)=>{s||n.add(fn(t,g,.999,.05,{rows:6,cap:1}),i)},d=(g=5,p=.62,_=.12)=>{if(!s)for(let v=0;v<g;v++){let w=(v/(g-1)-.5)*2*p;h(.84,w,[_*.95,_*.85,_*.55],v%2?a:i,.02)}},m=(g,p=1.15,_=.055)=>{n.add(fn(t,g,s?.94:.9,_,{a0:p,a1:Math.PI*2-p,two:1,rows:8,seg:24}),i);let v=9;for(let w=0;w<v;w++){let b=p+(Math.PI*2-2*p)*w/(v-1);ce(n,t,M.s,w%2?r:i,g+.01,b,[.125,.1,.085],.02)}};if(e===1){f(),d(6,.75,.12);for(let g of[1,-1])h(.76,g*1.2,[.09,.13,.06])}if(e===2&&(f(),d(6,.7,.125),m(.5)),e===3){if(f(),!s)for(let g of[1,-1])h(.86,g*.38,[.2,.1,.07],i,.01),h(.8,g*.78,[.1,.15,.07]);m(.14,1.25,.07)}if(e===4){f(.82),d(4,.5,.1);let g=l-.02,p=-o*.75;if(!s)n.add(M.t,c,[0,g,p],[.9,0,0],[.1,.1,.28]),u(0,g+.1,p-.12,[.15,.15,.15]),u(0,g-.04,p-.27,[.15,.2,.14],a,[.35,0,0]),u(0,g-.3,p-.3,[.13,.22,.12]),u(0,g-.52,p-.25,[.08,.14,.08],r);else{let _=-ls(t,.7);u(0,_i+t.H*.66,_-.1,[.13,.16,.12]),u(0,_i+t.H*.48,_-.14,[.11,.19,.1],a)}}if(e===5){f(.82),d(5,.6,.11);for(let g of[1,-1]){let p=g*(ls(t,.78)+.05),_=_i+t.H*.78;n.add(M.s,c,[p,_,0],[0,0,0],.07),u(p+g*.14,_+.02,0,[.15,.16,.15]),u(p+g*.2,_-.17,0,[.12,.18,.12],a,[0,0,g*.2])}}if(e===6){if(f(.82),!s)for(let g of[1,-1])h(.86,g*.4,[.21,.1,.07],i,.01);for(let g of[1,-1]){for(let _=0;_<5;_++){let v=.7-_*.11,w=qi(t,Math.max(v,.08),g*1.02,.085);n.add(M.s,_%2?a:i,[w.x,w.y,w.z],[0,0,g*(_%2?.5:-.5)],[.1,.085,.085])}let p=qi(t,.16,g*1.02,.09);n.add(M.s,c,[p.x,p.y,p.z],[0,0,0],.05),u(p.x,p.y-.08,p.z,[.06,.08,.05],r)}}if(e===7)if(f(.82),d(5,.6,.1),s){let g=-ls(t,.68);u(0,_i+t.H*.68,g-.12,.16)}else n.add(M.t,c,[0,l+.03,-.03],[Math.PI/2,0,0],[.13,.13,.3]),u(0,l+.16,-.03,[.2,.18,.2]),u(.05,l+.24,.03,[.11,.07,.11],a);if(e===8){let g=t.sq>3,p=g?1.5:1.22,_=[0,_i+t.H*(g?.9:.86),g?-.04:-.1];s||u(_[0],_[1]+.1,_[2],[o*p,o*1.02,o*p*.88]);for(let v=0;v<22;v++){let w=v*2.4,b=v/22;if(s&&b>.45)continue;let E=-.35+b*1.35,y=Math.sqrt(Math.max(0,1-Math.pow(b*.95,2))),x=Math.sin(w)*y*o*p,S=Math.cos(w)*y*o*p*.88+_[2];S>.06&&E<(g?.2:.42)||u(x,_[1]+E*o*.95,S,.15,v%3?i:a)}}if(e===9){f();for(let g=0;g<26;g++){let p=.5+g%5*.105,_=.95+g*.618%1*(Math.PI*2-1.9);h(p,_,[.105,.105,.095],[i,a,r][g%3],.05)}if(!s)for(let g=0;g<8;g++)h(.85+g%2*.06,(g/7-.5)*1.7,[.1,.1,.085],g%2?a:i,.03)}if(e===10&&(f(.84),!s))for(let g=0;g<15;g++){let p=g<9,_=p?g/9*6.283:g/6*6.283+.3,v=p?.88:.965,w=Sg(null,t,v,_),b=qi(t,v,_,.02);w.y+=.55,w.normalize(),n.addM(M.k,g%2?a:i,new Pe().compose(b.addScaledVector(w,.12),new Pn().setFromUnitVectors(new D(0,1,0),w),new D(.1,.34,.1)))}if(e===11&&!s)for(let g=0;g<7;g++){let p=g/6,_=o*(.75-p*1.6),v=l-.06-Math.pow(p-.42,2)*.5;n.add(M.k,g%2?a:i,[0,v+.14,_],[.5-p*1.3,0,0],[.075,.42,.12])}if(e===12&&(f(),d(5,.62,.115),m(.36,1.2,.06),!s)){for(let p of[1,-1])ce(n,t,M.s,"#ff5d9e",.86,.85,[.12,.08,.05],.11,p*.5+(p<0?Math.PI:0));let g=qi(t,.86,.85,.14);for(let p of[1,-1])n.add(M.s,"#ff5d9e",[g.x+p*.09,g.y+.02,g.z],[0,.8,p*.5],[.1,.065,.05]);n.add(M.s,"#ffd34d",[g.x,g.y+.02,g.z+.03],[0,0,0],.045)}}function FS(n,t,e,i){let s=fe(i,"#000000",.18),r=fe(i,"#ffffff",.55);if(e===1&&n.add(fn(t,.1,.42,.028),i).add(fn(t,.1,.13,.036,{rows:2}),s),e===2)for(let a=0;a<5;a++)n.add(fn(t,.1+a*.064,.1+(a+1)*.064,.028,{rows:2}),a%2?dn:i);if(e===3&&n.add(fn(t,.1,.42,.03,{flare:.26,two:1,wave:6,seg:48}),i),e===4&&(n.add(fn(t,.1,.42,.028),i),ce(n,t,M.star,"#ffd34d",.3,0,.11,.05)),e===5&&(n.add(fn(t,.2,.3,.03,{flare:.34,two:1,wave:8,seg:56}),r),n.add(fn(t,.22,.3,.04,{flare:.24,two:1,wave:7,seg:56}),i),n.add(fn(t,.29,.33,.03,{rows:2}),s)),e===6&&(n.add(fn(t,.03,.24,.028),i),n.add(fn(t,.22,.26,.036,{rows:2}),s)),e===7){n.add(fn(t,.1,.44,.03),i),n.add(fn(t,.1,.44,.034,{a0:-.07,a1:.07,seg:3}),dn);for(let a of[.18,.27,.36])ce(n,t,M.s,s,a,0,.028,.045);n.add(fn(t,.4,.46,.06,{rows:3}),r)}}function OS(n,t,e,i){let s=_i+t.H*.86,r=Math.max(ls(t,.86)*1.06,.27),a=fe(i,"#000000",.2),o=fe(i,"#ffffff",.5);if(e===1&&(n.add(M.half,i,[0,s,0],[0,0,0],[r,r*.85,r]),n.add(M.s,a,[0,s+.02,r*.95],[.12,0,0],[r*.75,.03,r*.6]),n.add(M.s,a,[0,s+r*.85,0],[0,0,0],.045)),e===2){for(let l=0;l<7;l++){let c=l/7*Math.PI*2;n.add(M.k4,"#ffc933",[Math.sin(c)*r*.72,s+.26,Math.cos(c)*r*.72],[0,c,0],[.09,.22,.05]),n.add(M.sl,i,[Math.sin(c)*r*.77,s+.38,Math.cos(c)*r*.77],[0,0,0],.045)}n.add(new Kn(r*.78,r*.78,.16,24,1,!1),"#ffc933",[0,s+.14,0])}if(e===3&&(n.add(M.half,i,[0,s,0],[0,0,0],[r*1.05,r*.95,r*1.05]),n.add(M.t,o,[0,s+.02,0],[Math.PI/2,0,0],[r*1,r*1,.5]),n.add(M.s,dn,[0,s+r*.98,0],[0,0,0],.12)),e===4){n.add(M.k,i,[0,s+.36,0],[0,0,0],[r*.68,.6,r*.68]),n.add(M.s,dn,[0,s+.68,0],[0,0,0],.08);for(let l=0;l<6;l++){let c=l*2.1;n.add(M.sl,o,[Math.sin(c)*r*(.55-l*.07),s+.16+l*.07,Math.cos(c)*r*(.55-l*.07)],[0,0,0],.045)}}if(e===5)for(let l=0;l<9;l++){let c=l/9*Math.PI*2,h=Math.sin(c)*r*.95,u=Math.cos(c)*r*.95;n.add(M.s,l%3?i:dn,[h,s+.1,u],[0,0,0],.09),n.add(M.sl,"#ffd34d",[h*1.16,s+.11,u*1.16],[0,0,0],.045)}if(e===6){n.add(M.arcT,a,[0,s-.1,0],[0,0,0],[r*1.1,r*1.28,r*.3]);for(let l of[1,-1])n.add(M.c,i,[l*r*1.14,s-.14,0],[0,0,Math.PI/2],[.15,.13,.15]),n.add(M.c,o,[l*r*1.14+l*.07,s-.14,0],[0,0,Math.PI/2],[.09,.03,.09])}if(e===7&&(n.add(M.c,a,[0,s+.06,0],[0,0,0],[r*1.5,.045,r*1.5]),n.add(M.tap,i,[0,s+.28,0],[0,0,0],[r*.85,.42,r*.85]),n.add(M.c,o,[0,s+.13,0],[0,0,0],[r*.85,.08,r*.85])),e===8)for(let l of[1,-1])n.add(M.s,i,[r*.5+l*.13,s+.16,r*.45],[0,0,l*.45],[.14,.1,.06]),n.add(M.s,a,[r*.5,s+.16,r*.48],[0,0,0],.05)}function BS(n,t,e,i){let r=t.hi<.3?.5:.38,a=t.hi<.3?.13:.16;if(!(e<1)){for(let o of[r,-r])e===1&&ce(n,t,M.sq,i,.67,o,[a*1.12,a*.95,a],.09),e===2&&(ce(n,t,M.s,Hn,.67,o,[a*1.05,a*.85,.05],.08),ce(n,t,M.t,i,.67,o,[a,a*.82,a*.9],.09)),e===3&&(ce(n,t,M.star,i,.67,o,[a*1.25,a*1.25,a*.5],.1),ce(n,t,M.s,Hn,.67,o,[a*.5,a*.5,.05],.13)),e===4&&(ce(n,t,M.heart,i,.67,o,[a*1.1,a*1.1,a*.5],.1),ce(n,t,M.s,Hn,.67,o,[a*.5,a*.45,.05],.13));ce(n,t,M.b,i,.67+.01,0,[.12,.03,.03],.12)}}function kS(n,t,e,i){let s=fe(i,"#000000",.2);if(e===1&&(n.add(fn(t,.4,.47,.05,{rows:4}),i),ce(n,t,lt(.15,.34,.06,.04),i,.33,.35,1,.07),ce(n,t,lt(.15,.06,.065,.02),dn,.26,.35,1,.075)),e===2){for(let r of[1,-1])ce(n,t,M.k,i,.43,r*.17,[.09,.16,.05],.06,r*Math.PI/2);ce(n,t,M.s,s,.43,0,.045,.07)}if(e===3)for(let r=-5;r<=5;r++)ce(n,t,M.sl,r%2?i:dn,.44-.05*Math.cos(r*.3),r*.24,.05,.045);e===4&&(ce(n,t,M.c,"#ffc933",.36,0,[.11,.04,.11],.05),n.add(fn(t,.43,.45,.03,{rows:2,a0:-1.5,a1:1.5}),i),ce(n,t,M.star,dn,.36,0,.07,.07))}function zS(n,t,e,i){let s=fe(i,"#000000",.2),r=fe(i,"#ffffff",.5),a=-ls(t,.4),o=_i+t.H*.4;if(e===1&&(n.add(lt(.5,.54,.26,.1),i,[0,o,a-.1]),n.add(lt(.34,.22,.1,.05),s,[0,o-.1,a-.26]),n.add(M.s,r,[0,o-.02,a-.32],[0,0,0],.035)),e===2&&n.add(fn(t,.02,.46,.07,{a0:Math.PI*.55,a1:Math.PI*1.45,flare:.3,two:1,seg:16}),(l,c)=>c<o-.28?r:i),e===3)for(let l of[1,-1])n.add(M.s,i,[l*.38,o+.2,a-.1],[0,l*.5,l*-.6],[.16,.4,.05]),n.add(M.s,r,[l*.32,o-.14,a-.1],[0,l*.5,l*-1.1],[.12,.27,.045]);if(e===4)for(let l of[1,-1])n.add(M.c,i,[l*.15,o,a-.14],[0,0,0],[.12,.44,.12]),n.add(M.k,s,[l*.15,o+.3,a-.14],[0,0,0],[.12,.18,.12]),n.add(M.k,"#ff9a3d",[l*.15,o-.32,a-.14],[Math.PI,0,0],[.09,.22,.09]);if(e===5){n.add(M.s,i,[0,o,a-.04],[0,0,0],[.44,.46,.22]);for(let l=0;l<6;l++){let c=l/6*6.28;n.add(M.s,s,[Math.sin(c)*.25,o+Math.cos(c)*.26,a-.16],[0,0,0],[.1,.1,.08])}n.add(M.s,s,[0,o,a-.21],[0,0,0],[.12,.12,.08])}}function GS(n,t,e){let i=fe(e,"#ffffff",.5);if(t===1&&(n.add(M.c,"#9aa3b5",[0,.42,.05],[0,0,0],[.01,.8,.01]),n.add(M.s,e,[0,1.02,.05],[0,0,0],[.25,.3,.25]),n.add(M.sl,dn,[.1,1.14,.2],[0,0,0],.05)),t===2&&(n.add(M.c,"#fff2c9",[0,.16,.08],[.3,0,0],[.022,.46,.022]),n.add(M.star,e,[0,.44,.17],[.3,0,0],.15)),t===3&&(n.add(M.c,"#8a5a3a",[0,.3,.05],[0,0,0],[.02,.8,.02]),n.add(lt(.36,.24,.03,.03),e,[.2,.56,.05]),n.add(M.heart,dn,[.2,.56,.07],[0,0,0],.07)),t===4&&(n.add(M.k,"#e0a566",[0,.06,.08],[Math.PI,0,0],[.09,.26,.09]),n.add(M.s,e,[0,.22,.08],[0,0,0],.11),n.add(M.s,i,[0,.34,.08],[0,0,0],.085),n.add(M.sl,"#ff4d5e",[0,.43,.08],[0,0,0],.04)),t===5&&(n.add(M.s,e,[0,.03,.16],[0,0,0],.17),n.add(M.t,dn,[0,.03,.16],[.6,0,0],[.165,.165,.12])),t===6){n.add(M.c,"#3b8f4c",[0,.14,.06],[0,0,0],[.018,.4,.018]);for(let s=0;s<6;s++){let r=s/6*6.28;n.add(M.s,e,[Math.sin(r)*.1,.38+Math.cos(r)*.1,.08],[0,0,0],[.065,.065,.04])}n.add(M.s,"#ffd34d",[0,.38,.1],[0,0,0],.06)}t===7&&(n.add(lt(.3,.36,.08,.03),e,[0,.08,.14]),n.add(lt(.27,.33,.085,.01),dn,[.015,.08,.14]),n.add(lt(.3,.36,.03,.03),e,[0,.08,.19]),n.add(M.star,"#ffd34d",[0,.1,.21],[0,0,0],.08))}var Mg=M.s,wg=(n,t)=>{M.s=n?M.sl:Mg;try{return t()}finally{M.s=Mg}},VS=(n,t)=>wg(t,()=>HS(n,t));function HS(n,t){let e=PS[n.b],i=on[n.c],s=on[n.pc],r=fe(i,"#ffffff",.55),a=fe(i,"#000000",.14),o=new Ue;if(o.add(fn(e,.001,.999,0,t?{rows:14,seg:24,cap:1}:{rows:22,seg:36,cap:1}),i),[1,2,3,4,7].includes(n.w)||ce(o,e,M.s,r,.3,0,[ls(e,.3)*.62,e.H*.24,.05],-.02),n.p===1)for(let[g,p,_]of[[.25,1.3,.11],[.45,2,.13],[.7,1.5,.09],[.3,2.9,.12],[.62,2.9,.14],[.35,-1.4,.12],[.58,-1.9,.1],[.78,-1.3,.07],[.85,2.6,.08],[.22,-2.3,.1]])ce(o,e,M.s,s,g,p,[_,_,.02],0);if(n.p===2)for(let g of[.14,.3,.46,.78,.9])o.add(fn(e,g,g+.065,.008,{rows:2,a0:g>.1&&g<.5?.62:.01,a1:g>.1&&g<.5?5.66:6.27,seg:30}),s);if(n.p===3&&ce(o,e,M.heart,s,.3,0,.15,.02),n.p===4&&ce(o,e,M.star,s,.3,0,.17,.02),n.p===5&&["#ff6b6b","#ffb13d","#ffe14a","#4fc06a","#4aa8ff","#a06bff"].forEach((g,p)=>o.add(fn(e,.14+p*.05,.19+p*.05,.009,{rows:2}),g)),n.p===6)for(let g=0;g<16;g++)ce(o,e,M.star,s,.2+g*37%70/100,.9+g*53%100/100*4.5,.05,.005,g);US(o,e,n.r,on[n.rc],!!n.h&&![5,6,8].includes(n.h)),NS(o,e,n.h&&n.h!==8&&[5,6].includes(n.t)?0:n.t,on[n.tc],i),FS(o,e,n.w,on[n.wc]),OS(o,e,n.h,on[n.hc]),BS(o,e,n.g,on[n.gc]),kS(o,e,n.n,on[n.nc]),zS(o,e,n.k,on[n.kc]),DS(o,e,n.m);let l=new Ue;LS(l,e,n.e);let c=[1,2,3,4,7].includes(n.w)?on[n.wc]:null,h=ls(e,.42),u=(g,p)=>{let _=new Ue;if(_.add(M.s,i,[g*.06,-.14,0],[0,0,g*.35],[.075,.21,.085]),_.add(M.s,i,[g*.13,-.31,0],[0,0,0],.085),c&&_.add(M.s,c,[g*.03,-.06,0],[0,0,g*.35],[.1,.14,.11]),p){let v=new Ue;GS(v,p,on[n.dc]),_.kit(v,[g*.16,-.3,.06])}return _.build()},f=n.w===6?on[n.wc]:a,d=()=>new Ue().add(M.s,f,[0,0,.05],[0,0,0],[.15,.1,.2]).build(),m=Math.max(ls(e,.14)*.55,.15);return{body:o.build(),eyes:l.build(),eyeY:_i+e.H*.67,armL:u(-1,0),armR:u(1,n.d),foot:d(),ax:h*.94,ay:_i+e.H*.43,fx:m,H:_i+e.H+(n.h||n.t?.35:.05)}}var pu=["","כלב","חתול","ארנב","אוגר","תוכי","צב","דרקון קטן","חד־קרן"],il=["","🐶","🐱","🐰","🐹","🦜","🐢","🐲","🦄"],el=["#c98b55","#8a5a3a","#f6f1e7","#3a3a46","#a9b0bd","#ffb35c","#8ed16f","#6fb8ff","#ff9ccb","#a98bff"],Tg=9,Ag=(n,t,e)=>(n|0)+10*(t|0)+100*(e|0),WS=n=>(n=Math.max(0,n|0),{c:n%10,h:Math.floor(n/10)%10,hc:Math.min(Math.floor(n/100),on.length-1)}),$S={1:[.58,.28,.205],2:[.56,.26,.19],3:[.5,.17,.175],4:[.33,.02,.235],5:[.64,.06,.15],6:[.3,.38,.13],7:[.64,.2,.18],8:[.84,.3,.15]};function qS(n,t,e,i){if(!e)return;let[s,r,a]=$S[t],o=fe(i,"#ffffff",.3),l=fe(i,"#000000",.16),c=new Ue,h=(d,m,g,p)=>c.add(M.s,m,d,p||[0,0,0],g),u=t===8?-.25:0,f=()=>{for(let d=0;d<5;d++)h([(d-2)*.3,.86-Math.abs(d-2)*.1,.5+u],d%2?o:i,[.24,.3,.2],[.5,0,(2-d)*.22])};if(e===1&&f(),e===2){c.add(M.t,"#ffffff",[0,1.02,.1],[Math.PI/2,0,0],[.24,.24,.5]);for(let d=0;d<5;d++){let m=(d-2)*.42;h([Math.sin(m)*.5,1.42+Math.cos(m)*.14,.1],d%2?o:i,[.15,.5,.15],[0,0,-m])}}if(e===3)for(let d of[1,-1])h([d*.66,.86,.05],"#ffffff",.14),h([d*.92,1.02,.05],i,[.3,.34,.3]),h([d*1.18,.8,.05],o,[.2,.34,.2],[0,0,d*.5]);if(e===4)for(let d=0;d<6;d++){let m=-.75+d*.38;c.add(M.k,d%2?o:i,[0,Math.cos(m)*1.14,-Math.sin(m)*1.1],[-m,0,0],[.17,.72,.24])}if(e===5)for(let d=0;d<13;d++){let m=d*2.4,g=d/13,p=Math.sqrt(1-Math.pow(1-g*.55,2));h([Math.sin(m)*p*1.02,(1-g*.55)*1.03,Math.cos(m)*p*.95-.05],[i,o,l][d%3],.29)}if(e===6)for(let d of[1,-1]){for(let m=0;m<4;m++)h([d*(1.02+m*.05),.35-m*.36,.25],m%2?o:i,[.2,.22,.2],[0,0,d*(m%2?.4:-.4)]);h([d*1.18,-1,.25],"#ffffff",.13),h([d*1.18,-1.2,.25],l,[.14,.2,.14]),h([d*.45,.9,.3],i,[.5,.2,.4],[0,0,-d*.45])}if(e===7){for(let d of[1,-1])h([d*.36,1.1,.25],i,[.36,.24,.16],[0,0,d*.45]),h([d*.36,1.1,.38],o,[.2,.11,.06],[0,0,d*.45]);h([0,1.08,.32],l,.16)}if(e===8)for(let d=0;d<18;d++){let m=d/18*6.283,g=d%2?1.2:1.08;h([Math.sin(m)*g,Math.cos(m)*g*.98,-.12],d%2?o:i,[.32,.34,.28])}if(e===9){f(),h([.72,.82,.42+u],"#ff5d9e",.17);for(let d=0;d<5;d++){let m=d/5*6.283;h([.72+Math.sin(m)*.24,.82+Math.cos(m)*.24,.4+u],d%2?"#ffffff":"#ffe3f0",[.15,.15,.09])}}n.kit(c,[0,s,r],[t===1||t===2?-.05:0,0,0],a)}var XS=(n,t,e)=>wg(e,()=>YS(n,t));function YS(n,t){let{c:e,h:i,hc:s}=WS(t),r=el[e]||el[0],a=fe(r,"#ffffff",.6),o=fe(r,"#000000",.3),l=new Ue,c=new Ue,h=new Ue,u=new Ue,f=(g,p,_,v=.05)=>{for(let w of[1,-1])l.add(M.s,Hn,[w*_,g,p],[0,0,0],[v,v*1.2,v*.7]),l.add(M.sl,dn,[w*_+v*.3,g+v*.45,p+v*.5],[0,0,0],v*.3)},d=(g,p,_,v,w=r)=>{c.add(M.s,w,[g,_/2-.01,p],[0,0,0],[v,_*.6,v]).add(M.s,w,[-g,_/2-.01,-p],[0,0,0],[v,_*.6,v]),h.add(M.s,w,[-g,_/2-.01,p],[0,0,0],[v,_*.6,v]).add(M.s,w,[g,_/2-.01,-p],[0,0,0],[v,_*.6,v])};if(n===1){l.add(M.s,r,[0,.34,-.06],[0,0,0],[.2,.2,.32]).add(M.s,r,[0,.58,.28],[0,0,0],[.21,.2,.2]).add(M.s,a,[0,.52,.44],[0,0,0],[.11,.09,.12]).add(M.s,Hn,[0,.56,.55],[0,0,0],[.045,.035,.03]).add(M.s,a,[0,.27,.1],[0,0,0],[.14,.14,.16]);for(let g of[1,-1])l.add(M.s,o,[g*.2,.56,.25],[0,0,g*.25],[.06,.17,.1]);l.add(M.t,"#ff5a5f",[0,.45,.17],[1.1,0,0],[.15,.15,.15]).add(M.s,"#ff7a9a",[0,.45,.5],[.5,0,0],[.04,.06,.02]),f(.63,.44,.09),d(.12,.14,.24,.07),u.add(M.s,r,[0,.12,-.08],[-.6,0,0],[.05,.17,.05])}if(n===2){l.add(M.s,r,[0,.32,-.04],[0,0,0],[.17,.18,.3]).add(M.s,r,[0,.56,.26],[0,0,0],[.21,.18,.18]).add(M.s,a,[0,.5,.4],[0,0,0],[.09,.06,.06]).add(M.s,"#ff7a9a",[0,.53,.45],[0,0,0],.022);for(let g of[1,-1]){l.add(M.k,r,[g*.13,.74,.24],[0,0,-g*.2],[.08,.16,.05]).add(M.k,"#ffb3c6",[g*.13,.73,.27],[0,0,-g*.2],[.045,.1,.03]);for(let p of[0,1])l.add(M.c,dn,[g*.17,.5+p*.04,.4],[0,0,Math.PI/2+g*(p?.15:-.1)],[.006,.2,.006])}for(let g of[-.18,-.05,.08])l.add(M.s,o,[0,.47,g],[0,0,0],[.1,.04,.035]);f(.6,.41,.09,.048),d(.1,.15,.24,.055),u.add(M.s,r,[0,.2,-.06],[-.3,0,0],[.04,.26,.04]).add(M.s,o,[0,.43,-.13],[0,0,0],.05)}if(n===3){l.add(M.s,r,[0,.27,-.06],[0,0,0],[.2,.22,.26]).add(M.s,r,[0,.5,.17],[0,0,0],[.18,.17,.17]).add(M.s,"#ff8fab",[0,.49,.34],[0,0,0],.025).add(M.b,dn,[0,.41,.33],[0,0,0],[.05,.06,.02]);for(let g of[1,-1])l.add(M.s,r,[g*.08,.82,.12],[-.15,0,-g*.12],[.055,.24,.045]).add(M.s,"#ffb3c6",[g*.08,.82,.155],[-.15,0,-g*.12],[.03,.17,.03]);f(.54,.31,.08),d(.1,.12,.16,.075),u.add(M.s,dn,[0,.02,-.02],[0,0,0],.09)}if(n===4){l.add(M.s,r,[0,.28,0],[0,0,0],[.24,.25,.26]).add(M.s,a,[0,.22,.1],[0,0,0],[.17,.17,.18]).add(M.s,"#ff8fab",[0,.34,.27],[0,0,0],.025);for(let g of[1,-1])l.add(M.s,r,[g*.16,.5,.03],[0,0,0],[.07,.07,.04]).add(M.s,"#ffb3c6",[g*.16,.5,.06],[0,0,0],[.04,.04,.02]).add(M.s,a,[g*.13,.28,.22],[0,0,0],.08);f(.39,.23,.09,.042),d(.1,.09,.1,.055,"#ffb3c6"),u.add(M.s,r,[0,0,0],[0,0,0],.05)}if(n===5){l.add(M.s,r,[0,.36,0],[.25,0,0],[.17,.25,.17]).add(M.s,r,[0,.64,.06],[0,0,0],.15).add(M.k,"#ffb13d",[0,.62,.25],[1.9,0,0],[.05,.14,.05]).add(M.s,a,[0,.34,.1],[.2,0,0],[.12,.18,.1]);for(let g=0;g<3;g++)l.add(M.s,["#ff6b6b","#ffcf4a","#4aa8ff"][g],[0,.82-g*.03,-g*.06],[-.4-g*.3,0,0],[.03,.1,.03]);f(.67,.18,.08,.035),c.add(M.s,o,[.18,.42,-.03],[0,0,.2],[.04,.17,.11]),h.add(M.s,o,[-.18,.42,-.03],[0,0,-.2],[.04,.17,.11]),l.add(M.c,"#ffb13d",[.06,.06,0],[0,0,0],[.018,.14,.018]).add(M.c,"#ffb13d",[-.06,.06,0],[0,0,0],[.018,.14,.018]),u.add(M.s,"#4aa8ff",[0,-.05,-.12],[.8,0,0],[.07,.03,.2])}if(n===6){l.add(M.half,o,[0,.16,-.03],[0,0,0],[.3,.28,.34]).add(M.c,r,[0,.15,-.03],[0,0,0],[.31,.06,.35]);for(let g=0;g<5;g++){let p=g/5*6.28;l.add(M.s,r,[Math.sin(p)*.17,.34,-.03+Math.cos(p)*.19],[0,0,0],[.07,.04,.07])}l.add(M.s,r,[0,.43,-.03],[0,0,0],[.08,.03,.08]).add(M.s,r,[0,.3,.38],[0,0,0],[.13,.12,.13]),f(.34,.48,.06,.032),d(.2,.2,.13,.075),u.add(M.k,r,[0,-.05,-.05],[-1.8,0,0],[.04,.13,.04])}if(n===7){l.add(M.s,r,[0,.34,-.03],[0,0,0],[.2,.22,.28]).add(M.s,r,[0,.64,.2],[0,0,0],[.19,.17,.19]).add(M.s,r,[0,.58,.36],[0,0,0],[.12,.09,.1]).add(M.s,a,[0,.3,.1],[0,0,0],[.14,.17,.18]);for(let g of[1,-1])l.add(M.k,"#ffcf4a",[g*.1,.84,.14],[-.3,0,-g*.2],[.04,.15,.04]);for(let g=0;g<4;g++)l.add(M.k4,"#ff8a5c",[0,.62-g*.05,-0-g*.1],[-.5,0,0],[.05,.13,.05]);f(.69,.34,.09,.045),d(.12,.12,.2,.08),c.add(M.s,"#ff8a5c",[.3,.5,-.08],[0,-.3,-.7],[.05,.22,.14]),h.add(M.s,"#ff8a5c",[-.3,.5,-.08],[0,.3,.7],[.05,.22,.14]),u.add(M.k,r,[0,-.04,-.14],[-1.7,0,0],[.08,.34,.08])}if(n===8){l.add(M.s,r,[0,.46,-.06],[0,0,0],[.19,.2,.31]).add(M.s,r,[0,.66,.2],[.5,0,0],[.11,.24,.12]).add(M.s,r,[0,.84,.32],[.4,0,0],[.14,.14,.2]).add(M.s,a,[0,.78,.47],[0,0,0],[.1,.08,.08]).add(M.k,"#ffd34d",[0,1.08,.34],[.25,0,0],[.035,.24,.035]),["#ff7ac2","#ffb13d","#7bd66f","#4aa8ff","#a06bff"].forEach((g,p)=>{l.add(M.s,g,[0,.98-p*.1,.2-p*.06],[0,0,0],[.06,.09,.09])});for(let g of[1,-1])l.add(M.k,r,[g*.09,1,.27],[0,0,-g*.2],[.04,.11,.03]);f(.87,.44,.11,.042),d(.1,.16,.34,.058),["#ff7ac2","#a06bff","#4aa8ff"].forEach((g,p)=>u.add(M.s,g,[(p-1)*.05,0,-.06],[-.5,0,(p-1)*.2],[.045,.2,.06]))}let m={1:[.42,-.34],2:[.36,-.3],3:[.28,-.32],4:[.2,-.26],5:[.24,-.1],6:[.14,-.36],7:[.3,-.28],8:[.5,-.36]}[n]||[0,0];return qS(l,n,i,on[s]),{body:l.build(),la:c.build(),lb:h.build(),tail:u.build(),tp:m,H:({1:.85,2:.9,3:1.1,4:.6,5:.95,6:.5,7:1,8:1.3}[n]||.8)+(i?.12:0)}}var ZS=new Gn({color:"#1a0f3a",transparent:!0,opacity:.2,depthWrite:!1}),JS=new Gi(1,20).rotateX(-Math.PI/2),Eg=n=>{let t=new Le(JS,ZS);return t.scale.setScalar(n),t.position.y=.045,t.renderOrder=1,t},Is=(n,t=!0)=>{let e=new Le(n,ai);return e.castShadow=t,e},Vd=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),Cg=(n,t,e,i)=>{let s=(t-n+Math.PI*3)%(Math.PI*2)-Math.PI;return n+s*(1-Math.exp(-e*i))},nl=class{constructor(t,e,i="",s){this.type=t,this.name=i,this.g=new An;let r=XS(t,e,s);this.H=r.H,this.in=new An;let a=Eg(.36);a.position.y=.04,this.g.add(this.in,a),this.body=Is(r.body),this.la=Is(r.la,!1),this.lb=Is(r.lb,!1),this.tail=Is(r.tail,!1),this.tail.position.set(0,r.tp[0],r.tp[1]),this.in.add(this.body,this.la,this.lb,this.tail),this.t=Math.random()*9,this.yaw=0,this.sp=0}update(t,e,i,s=1.15){this.t+=t;let r=this.g.position,a=e.x-r.x,o=e.z-r.z,l=Math.hypot(a,o);l>9&&r.set(e.x-.8,0,e.z-.5);let c=l>s?Math.min((l-s+.15)*4.5,6.5):0;this.sp=Vd(this.sp,c,9,t),l>.02&&this.sp>.05&&(r.x+=a/l*this.sp*t,r.z+=o/l*this.sp*t,this.yaw=Cg(this.yaw,Math.atan2(a,o),10,t)),r.y=Vd(r.y,i?i(r.x,r.z):0,14,t),this.g.rotation.y=this.yaw;let h=Math.min(this.sp/3,1),u=this.t*13,f=this.type===3||this.type===4?Math.abs(Math.sin(u*.5))*.16*h:Math.abs(Math.sin(u))*.04*h;if(this.in.position.y=f+(this.type===5?h*(.35+Math.sin(u)*.06):0),this.type===5){let m=.25+Math.sin(this.t*(h>.2?26:2))*(h>.2?.7:.08);this.la.rotation.z=m*.5,this.lb.rotation.z=-m*.5}else this.type===7?(this.la.rotation.x=Math.sin(u)*.35*h,this.lb.rotation.x=-this.la.rotation.x):(this.la.rotation.x=Math.sin(u)*.5*h,this.lb.rotation.x=-Math.sin(u)*.5*h);this.tail.rotation.y=Math.sin(this.t*(h>.2?14:6))*.45;let d=1+Math.sin(this.t*2.4)*.018*(1-h);this.body.scale.set(1,d,1)}dispose(){this.g.removeFromParent();for(let t of[this.body,this.la,this.lb,this.tail])t.geometry.dispose()}},Da=class{constructor(t,e){this.low=e,this.g=new An,this.in=new An,this.g.add(this.in,Eg(.6)),this.t=Math.random()*9,this.yaw=0,this.wantYaw=null,this.sp=0,this.em=null,this.emT=0,this.y=0,this.set(t)}set(t){if(this.P)for(let i of this.in.children.slice())i.removeFromParent(),i.geometry.dispose();let e=this.P=VS(t,this.low);this.look=t,this.H=e.H,this.body=Is(e.body),this.eyes=Is(e.eyes,!1),e.eyes.translate(0,-e.eyeY,0),this.eyes.position.y=e.eyeY,this.aL=Is(e.armL,!1),this.aR=Is(e.armR,t.d>0),this.aL.position.set(-e.ax,e.ay,0),this.aR.position.set(e.ax,e.ay,0),this.fL=Is(e.foot,!1),this.fR=new Le(e.foot,ai),this.fL.position.set(-e.fx,.1,.05),this.fR.position.set(e.fx,.1,.05),this.in.add(this.body,this.eyes,this.aL,this.aR,this.fL,this.fR)}emote(t){this.em=t,this.emT=0}update(t,e=0,i=0){this.t+=t,this.sp=Vd(this.sp,e,12,t);let s=Math.min(this.sp/3.2,1),r=this.t*11,a=Math.sin(r),o=this.in,l=Math.abs(a)*.09*s,c=a*.07*s,h=0,u=1+Math.sin(this.t*2.3)*.016*(1-s),f=a*.8*s,d=this.look.d?-.35:-a*.8*s,m=-.12-.06*Math.sin(this.t*2.3),g=-m,p=a,_=-a,v=s;if(this.em){this.emT+=t;let b=this.emT;if(this.em==="wave")d=0,g=2.3+Math.sin(b*13)*.4,c+=Math.sin(b*6)*.05,b>1.7&&(this.em=null);else if(this.em==="jump"){let E=b/.55%1;l+=Math.sin(E*Math.PI)*.75,u*=1+.14*Math.sin(E*Math.PI*2),m=-1.5,g=1.5,b>1.1&&(this.em=null)}else if(this.em==="dance"){let E=b*7;l+=Math.abs(Math.sin(E))*.16,c+=Math.sin(E)*.2,h=Math.sin(E*.5)*.9,m=-1.3-Math.sin(E)*.8,g=1.3-Math.sin(E)*.8,b>3.6&&(this.em=null)}else this.em==="spin"?(h=b*9,l+=Math.sin(Math.min(b/1.4,1)*Math.PI)*.4,m=-1.4,g=1.4,b>1.4&&(this.em=null)):this.em==="sad"&&(u*=.93,c+=Math.sin(b*3)*.06,f=-.2,b>2&&(this.em=null))}l+=i,i>.05&&(m=-1.7,g=1.7),o.position.y=l,o.rotation.set(0,h,c),o.scale.set(2-u,u,2-u),this.aL.rotation.set(f,0,m),this.aR.rotation.set(d,0,g),this.fL.position.y=.1+Math.max(0,p)*.13*v,this.fL.position.z=.05+Math.cos(r)*.13*v,this.fR.position.y=.1+Math.max(0,_)*.13*v,this.fR.position.z=.05-Math.cos(r)*.13*v;let w=this.t*.31%1;this.eyes.scale.y=w>.965?.12:1,this.wantYaw!=null&&(this.yaw=Cg(this.yaw,this.wantYaw,11,t)),this.g.rotation.y=this.yaw}dispose(){this.g.removeFromParent();for(let t of this.in.children)t.geometry.dispose()}};var Wd=23,pn=[{id:3,n:3,g:"odd",x:-9.5,z:3.5,r:2.5},{id:4,n:4,g:"odd",x:9.5,z:3.5,r:2.9}],Rg=[[-4.6,8.4],[4.6,8.4],[-11.6,10.4],[11.6,10.4],[-6,14.4],[6,14.4]];function Pg(n){pn.length===2&&n.forEach((t,e)=>pn.push({id:11+e,n:2,g:t,x:Rg[e][0],z:Rg[e][1],r:1.75}))}function jS(n,t,e){let i=e==="h3"?["#4ee6cf","#ffd34d","#ff8fd0","#8fb0ff","#ff9a5c","#a5f07a"]:["#ff7b6b","#4aa8e8","#ef6fa5","#5fb35a","#ffb13d","#9b7bff"];pn.filter(s=>s.n===2).forEach((s,r)=>{let a=i[r%6],o=e==="h3"?"#3b2a80":"#fffbe8";n.add(M.c,a,[s.x,.05,s.z],[0,0,0],[s.r,.1,s.r]).add(M.c,o,[s.x,.07,s.z],[0,0,0],[s.r*.86,.1,s.r*.86]),(e==="h3"?t:n).add(M.tt,a,[s.x,.13,s.z],[Math.PI/2,0,0],[s.r*.6,s.r*.6,.6]);for(let l of[1,-1])(e==="h3"?t:n).add(M.d,a,[s.x+l*.85,.135,s.z],[-Math.PI/2,0,0],.42);for(let l of[1,-1])n.add(M.c,fe(a,"#000000",.2),[s.x+l*.95,.85,s.z-s.r-.1],[0,0,0],[.07,1.7,.07]).add(M.s,"#ffd34d",[s.x+l*.95,1.75,s.z-s.r-.1],[0,0,0],.14);n.add(lt(2.1,.62,.14,.16),a,[s.x,1.38,s.z-s.r-.1])})}var cs=[{x:-8,z:-6.5,r:1.5},{x:8,z:-6.5,r:1.5}],Ig={x:0,z:-15.2};function Lg(n,t){return Math.abs(n)<2&&t<-10.4&&t>-17?t<-13?1.5:Math.ceil((-10.4-t)/.52)*.3:0}var $d=[[-15.5,-10.5],[15.5,-10.5],[-18,3],[18,3]].map(([n,t])=>{let e=Math.hypot(n,t-2);return{x:n-n/e*3.3,z:t-(t-2)/e*3.3}}),Dr={h3:[[0,1,1.75]],hadar:[[0,1,1.65]]};function qd(n){let t=document.createElement("canvas");t.width=4,t.height=256;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);n.forEach(([r,a])=>i.addColorStop(r,a)),e.fillStyle=i,e.fillRect(0,0,4,256);let s=new va(t);return s.colorSpace=Bn,s}function QS(n){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=e.createRadialGradient(128,128,4,128,128,128);i.addColorStop(0,"#fff"),i.addColorStop(.3,n[0]),i.addColorStop(1,n[1]),e.fillStyle=i,e.fillRect(0,0,256,256),e.translate(128,128),e.lineCap="round";for(let r=0;r<5;r++){e.rotate(Math.PI*2/5),e.beginPath();for(let a=6;a<128;a+=3){let o=a*.03;e.lineTo(Math.cos(o)*a,Math.sin(o)*a)}e.strokeStyle="rgba(255,255,255,.55)",e.lineWidth=9,e.stroke()}let s=new va(t);return s.colorSpace=Bn,s}function Xd(n){let t=new An,e=new Ue;e.add(M.t,n.ring,[0,1.75,0],[0,0,0],[1.5,1.7,1.3]);for(let r=0;r<10;r++){let a=r/10*6.283;e.add(n.id==="hadar"?M.s:M.oct,n.gems[r%n.gems.length],[Math.sin(a)*1.5,1.75+Math.cos(a)*1.7,.1],[0,0,a],n.id==="hadar"?.21:[.16,.26,.16])}let i=new Le(e.build(),ai);i.castShadow=!0;let s=new Le(new Gi(1.42,40),new Gn({map:QS(n.swirl),side:si}));return s.position.y=1.75,s.scale.y=1.13,t.add(i,s),t.userData.spin=s,t}var Yd={h3:{id:"h3",ring:"#6b56ff",gems:["#5ef2d6","#ff7ac2","#ffd34d"],swirl:["#7df5e3","#5a2bd6"],sky:[[0,"#120a3a"],[.45,"#3b1f86"],[.75,"#b04fb0"],[1,"#ff9e8a"]],fog:"#7a3fa3",hemi:["#cfc4ff","#54308a",1.75],sun:["#ffe3c4",2.3],wall:"#8f7bff",stairs:"#7d69e8"},hadar:{id:"hadar",ring:"#ff9a2e",gems:["#ffd23e","#ff7b2e","#8fd14f"],swirl:["#fff0a0","#ff8a1e"],sky:[[0,"#4fb7f5"],[.55,"#a9e2fb"],[1,"#fff3cf"]],fog:"#cdeefb",hemi:["#ffffff","#9bc76a",1.9],sun:["#fff0cf",2.5],wall:"#ffc46b",stairs:"#f0b873"}};function Zd(n,t,e){let i=new Tr(t.hemi[0],t.hemi[1],t.hemi[2]),s=new Ar(t.sun[0],t.sun[1]);s.position.set(7,14,8),s.castShadow=!0,s.shadow.mapSize.set(1024,1024);let r=s.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=1,r.far=44,s.shadow.bias=-.0012,s.shadow.normalBias=.03,n.add(i,s,s.target),n.userData.sun=s}function Dg(n,t,e,i,s){let r=new Gi(s,72,0,Math.PI*2);n.add(r,t,[0,0,0],[-Math.PI/2,0,0]);let a=72,o=[],l=[],c=[[s,0],[s+.35,-.35],[s,-1],[s*.86,-3],[s*.55,-7],[s*.2,-11],[0,-12.5]],h=$i(5),u=[];for(let d=0;d<a;d++)u.push(.9+h()*.2);c.forEach(([d,m],g)=>{for(let p=0;p<a;p++){let _=p/a*6.2832,v=g>2?u[p*(g+3)%a]:1;o.push(Math.sin(_)*d*v,m*(g>2?u[p*g%a]:1),Math.cos(_)*d*v)}});for(let d=0;d<c.length-1;d++)for(let m=0;m<a;m++){let g=d*a+m,p=d*a+(m+1)%a;l.push(g,g+a,p,p,g+a,p+a)}let f=new Ye;f.setAttribute("position",new Me(o,3)),f.setIndex(l),f.computeVertexNormals(),n.add(f,(d,m)=>m>-1.2?e:fe(i,"#000000",Math.min(-m/26,.45)))}function KS(n,t,e){for(let i=0;i<5;i++)n.add(lt(4,.3,.54,.05),i%2?e:t,[0,.15+i*.3,-10.66-i*.52]);for(let i=1;i<5;i++)n.add(M.b,fe(t,"#000000",.15),[0,i*.3/2,-10.66-i*.52],[0,0,0],[3.9,i*.3,.5]);n.add(lt(4.6,1.5,4.2,.1),t,[0,.749,-15.1]);for(let i of[1,-1]){n.add(M.c,e,[i*2.1,.9,-10.5],[0,0,0],[.13,1.8,.13]).add(M.s,"#ffd34d",[i*2.1,1.9,-10.5],[0,0,0],.2).add(M.c,e,[i*2.1,2.1,-13.1],[0,0,0],[.13,1.6,.13]).add(M.s,"#ffd34d",[i*2.1,3,-13.1],[0,0,0],.2).add(M.c,e,[i*2.1,2.15,-11.8],[.5,0,0],[.07,.07,.07]);let s=Math.hypot(2.6,1.1);n.add(M.c,e,[i*2.1,2.2,-11.8],[-(Math.PI/2-Math.atan2(1.1,2.6)),0,0],[.07,s,.07])}}var Ng=(n,t,e,i,s,r=.06,a=1)=>{let o={3:[[-.35,.8,.35,.8],[.35,.8,.35,0],[-.15,0,.35,0],[.35,0,.35,-.8],[-.35,-.8,.35,-.8]],4:[[-.4,.8,-.4,0],[-.4,0,.4,0],[.4,.8,.4,-.8]]}[t];for(let[l,c,h,u]of o){let f=Math.hypot(h-l,u-c);n.add(lt(.22,f+.22,.1,.09),e,[i+(l+h)/2*a,r,s-(c+u)/2*a],[-Math.PI/2,0,-Math.atan2(h-l,u-c)],a)}};function t2(n,t,e,i){let s="#8fd46a",r="#7cc65c",a="#f6dfa4";Dg(n,s,"#6fbb51","#b98552",Wd);for(let v=0;v<26;v++){let w=i()*6.3,b=4+i()*17;n.add(M.d,i()<.5?r:"#9bdc76",[Math.sin(w)*b,.006+v*3e-4,Math.cos(w)*b],[-Math.PI/2,0,i()*6],[1.4+i()*2.4,1+i()*1.7,1])}n.add(new Es(4.2,5.7,60),a,[0,.02,1],[-Math.PI/2,0,0]),n.add(M.b,a,[0,.001,-7.4],[0,0,0],[2.6,.045,6.4]);for(let v of[1,-1])n.add(M.b,a,[v*6.6,.001,2.3],[0,-v*.18,0],[3.4,.042,1.5]);let o=new Ue;o.add(M.half,"#ff9326",[0,1.7,1],[Math.PI,0,0],[2.25,1.75,2.25]).add(M.c,"#fff1cf",[0,1.69,1],[0,0,0],[2.25,.07,2.25]).add(M.c,"#ffb13d",[0,1.72,1],[0,0,0],[2,.08,2]);for(let v=0;v<9;v++){let w=v/9*6.283;o.add(M.s,"#ffc65c",[Math.sin(w)*1.22,1.74,1+Math.cos(w)*1.22],[0,w,0],[.34,.07,.72])}o.add(M.c,"#ff5d73",[.75,2.9,.7],[0,0,-.28],[.13,3.1,.13]);for(let v=0;v<5;v++)o.add(M.c,"#ffffff",[.75-0+(-1.1+v*.55)*.28,2.9+(-1.1+v*.55),.7],[0,0,-.28],[.137,.2,.137]);o.add(M.c,"#ff5d73",[1.45,4.45,.7],[0,0,-1.3],[.13,.8,.13]);let l=new Le(new Ue().kit(o,[0,0,.3],[0,0,0],.7).build(),ai);l.castShadow=l.receiveShadow=!0,l.userData.mid=1;for(let v of pn.filter(w=>w.n>2)){let w=v.id===3?["#ff9326","#fff1cf","#ffb547"]:["#f2cf1d","#fffbe0","#ffe867"];n.add(M.c,w[0],[v.x,.05,v.z],[0,0,0],[v.r,.1,v.r]).add(M.c,w[1],[v.x,.06,v.z],[0,0,0],[v.r*.93,.1,v.r*.93]);for(let b=0;b<10;b++){let E=b/10*6.283,y=new Kn(1,1,1,8,1,!1,-.27,.54);n.add(y,w[2],[v.x+Math.sin(E)*.18,.075,v.z+Math.cos(E)*.18],[0,E,0],[v.r*.78,.1,v.r*.78])}Ng(n,v.id,"#3c7a3a",v.x,v.z,.17,1.15)}for(let v of cs){n.add(M.t,"#3aa7e8",[v.x,.3,v.z],[Math.PI/2,0,0],[v.r,v.r,1.1]).add(M.c,"#2b3a67",[v.x,.28,v.z],[0,0,0],[v.r*.97,.08,v.r*.97]).add(M.d,"#ffffff",[v.x,.33,v.z],[-Math.PI/2,0,0],.5);for(let w=0;w<6;w++){let b=w/6*6.28;n.add(M.c,"#ffffff",[v.x+Math.sin(b)*v.r,.13,v.z+Math.cos(b)*v.r],[0,0,0],[.07,.28,.07])}}let c=(v,w,b,E)=>{let y=new Ue;y.add(M.tap,"#9a6a3e",[0,.9,0],[0,0,0],[.24,1.9,.24]);let x=["#3f9d4a","#4fb257","#38913f"];[[0,2.6,0,1.25],[.75,2.2,.3,.85],[-.75,2.25,.2,.9],[.1,2.2,.8,.8],[0,3.35,-.05,.8]].forEach(([S,P,R,N],G)=>y.add(M.ico,x[G%3],[S,P,R],[G,G*2,0],N));for(let S=0;S<9;S++){let P=S*2.4,R=1.9+S*7%10/7;y.add(M.sl,E,[Math.sin(P)*1.62*(1-(R-1.9)*.26),R,Math.cos(P)*1.45*(1-(R-1.9)*.26)+.15],[0,0,0],.19)}n.kit(y,[v,0,w],[0,i()*6,0],b)},h=["#ff8c1a","#ffe23b","#ff8c1a","#b8e04a"],u=0;for(let v=-2.25;v<=2.25;v+=.3){let w=Math.PI+v;if(Math.abs(v)<.22)continue;let b=20.6+i()*1.2;c(Math.sin(w)*b,Math.cos(w)*b,1+i()*.35,h[u++%4])}for(let[v,w]of[[-15,-3],[15,-3],[-5.5,-12.5],[5.5,-12.5]])c(v,w,1,h[u++%4]),Dr.hadar.push([v,w,.7]);for(let v=-.9;v<=.9;v+=.16)n.add(M.ico,i()<.5?"#4fb257":"#3f9d4a",[Math.sin(v)*21.6,.25,Math.cos(v)*21.6],[v,v,0],[.9,.6,.8]),n.add(M.sl,h[u++%4],[Math.sin(v)*(21.6-.6),.55,Math.cos(v)*(21.6-.6)],[0,0,0],.14);[[-15.5,-10.5,"#ffe2b8","#ff7d5c"],[15.5,-10.5,"#d9f0ff","#4aa8e8"],[-18,3,"#ffe0ec","#ef6fa5"],[18,3,"#e9f7d2","#5fb35a"]].forEach(([v,w,b,E])=>{let y=new Ue;y.add(lt(3,2.3,2.6,.18),b,[0,1.15,0]).add(M.k4,E,[0,3,0],[0,Math.PI/4,0],[2.6,1.7,2.4]).add(lt(.8,1.35,.1,.3),fe(E,"#000000",.25),[0,.68,1.31]).add(M.sl,"#ffd34d",[.25,.7,1.4],[0,0,0],.06);for(let x of[1,-1])y.add(M.c,"#ffffff",[x*.95,1.4,1.3],[Math.PI/2,0,0],[.36,.06,.36]).add(M.c,"#8fdcff",[x*.95,1.4,1.32],[Math.PI/2,0,0],[.27,.06,.27]);y.add(M.b,fe(E,"#ffffff",.3),[.9,3.2,-.3],[0,0,0],[.4,1.2,.4]),n.kit(y,[v,0,w],[0,Math.atan2(-v,2-w),0],1.15),Dr.hadar.push([v,w,2.1])});let f=0,d=12.2;n.add(M.b,"#ffffff",[f,.03,d],[0,.3,0],[3.4,.05,2.6]);for(let v=0;v<4;v++)for(let w=0;w<3;w++)if((v+w)%2){let b=-1.27+v*.85,E=-.87+w*.87,y=Math.cos(.3),x=Math.sin(.3);n.add(M.b,"#ff7b7b",[f+b*y+E*x,.045,d-b*x+E*y],[0,.3,0],[.85,.05,.87])}n.add(M.half,"#e8546a",[f-.5,.07,d-.2],[0,0,0],[.55,.4,.38]).add(M.s,"#ffb13d",[f+.6,.25,d+.3],[0,0,0],.2).add(M.s,"#ffe23b",[f+1,.22,d-.1],[0,0,.4],[.24,.17,.17]);for(let[v,w,b]of[[-1,17.6,.3],[1,17.9,-.4]]){n.add(lt(1.1,.6,.8,.05),"#c98b4f",[v,.32,w],[0,b,0]);for(let E=0;E<7;E++)n.add(M.sl,h[E%2],[v-.33+E%4*.22,.66+(E>3?.13:0),w-.16+E%3*.16],[0,0,0],.16);Dr.hadar.push([v,w,.75])}for(let v=0;v<70;v++){let w=i()*6.3,b=6.5+i()*14,E=Math.sin(w)*b,y=Math.cos(w)*b;if(Math.abs(E)<2.4&&y<-8||pn.some(S=>Math.hypot(E-S.x,y-S.z)<S.r+.3)||cs.some(S=>Math.hypot(E-S.x,y-S.z)<2))continue;let x=["#ffffff","#ff8fc0","#ffe14a","#b690ff"][v%4];n.add(M.c6,"#4fa64a",[E,.11,y],[0,0,0],[.02,.22,.02]);for(let S=0;S<5;S++){let P=S/5*6.28;n.add(M.sl,x,[E+Math.sin(P)*.09,.24,y+Math.cos(P)*.09],[0,0,0],[.065,.035,.065])}n.add(M.sl,"#ffb13d",[E,.26,y],[0,0,0],.045)}["#ff7b7b","#ffb35c","#ffe56b","#8fdc7a","#74c6ff","#b690ff"].forEach((v,w)=>t.add(new ii(30-w*1.1,.56,6,60,Math.PI),v,[4,-8,-42]));let m=new Ue;for(let v=0;v<11;v++){let w=i()*6.3,b=30+i()*16,E=Math.sin(w)*b,y=-Math.abs(Math.cos(w)*b)-4,x=5+i()*9;for(let S=0;S<4;S++)m.add(M.sl,"#ffffff",[E+(S-1.5)*1.7,x+S%2*.7,y],[0,0,0],[1.9,1.15,1.2])}let g=new Le(m.build(),new Gn({vertexColors:!0,transparent:!0,opacity:.93,fog:!1}));e.push(v=>{g.position.x=Math.sin(v*.05)*4});let p=[];for(let v=0;v<14;v++){let w=new Le(M.sl,e2);w.userData.p=v/14,p.push(w)}e.push(v=>{for(let w of p){let b=(w.userData.p+v*.42)%1,E=w.userData.p*44;w.position.set(Math.sin(E)*b*1.15,1.3+Math.sin(b*Math.PI)*1.5-b*.1,1+Math.cos(E)*b*1.15),w.scale.setScalar(.12*(1-b*.5))}});let _=[];for(let v=0;v<7;v++){let w=new An,b=new Gn({color:["#ff8fc0","#ffe14a","#8fd0ff","#c9a2ff"][v%4],side:si}),E=new Le(mu,b),y=new Le(mu,b);y.rotation.y=Math.PI,w.add(E,y),w.userData={a:v*1.7,r:4+v*1.9,w1:E,w2:y},_.push(w)}return e.push(v=>{for(let w of _){let b=w.userData,E=v*.25+b.a;w.position.set(Math.sin(E)*b.r,1.3+Math.sin(v*1.3+b.a)*.5,Math.cos(E*1.3)*b.r+1),w.rotation.y=E;let y=Math.sin(v*14+b.a)*.9;b.w1.rotation.z=y,b.w2.rotation.z=y}}),p.forEach(v=>v.userData.mid=1),[l,g,...p,..._]}var e2=new Xs({color:"#ffb02e",roughness:.2,emissive:"#ff8a00",emissiveIntensity:.35}),mu=new Gi(.16,10);mu.rotateX(-Math.PI/2);mu.translate(.15,0,0);function n2(n,t,e,i){Dg(n,"#6a51c9","#8b6cf0","#5a3a8f",Wd);for(let y=0;y<30;y++){let x=i()*6.3,S=3+i()*18;n.add(M.d,i()<.5?"#614ac0":"#7760d8",[Math.sin(x)*S,.006+y*3e-4,Math.cos(x)*S],[-Math.PI/2,0,i()*6],[1.2+i()*2.2,1+i()*1.8,1])}let s=(y,x,S,P)=>n.add(M.c6,P,[y,.03,x],[0,i()*.3,0],[S,.07,S]);for(let y=0;y<30;y++){let x=y/30*6.283;s(Math.sin(x)*5,1+Math.cos(x)*5,.5,y%2?"#a996ff":"#9480f5")}for(let y=0;y<6;y++)s(.5,-5-y*.92,.5,"#a996ff"),s(-.5,-5.4-y*.92,.5,"#9480f5");for(let y of[1,-1])for(let x=0;x<3;x++)s(y*(5.9+x*0+x*.4),2+x*.5,.42,"#a996ff");let r=new Ue;r.add(M.tap,"#4a358f",[0,.35,1],[0,0,0],[2.5,.7,2.5]).add(M.tap,"#7b62e0",[0,.85,1],[0,0,0],[1.8,.35,1.8]);let a=(y,x,S,P,R,N,G,O=0,H=0)=>{y.add(new Kn(N*.9,N,R*.7,6),(j,q)=>fe(G,"#ffffff",Math.min(Math.max((q-S)/R,0),1)*.45),[x,S+R*.35,P],[O,0,H]);let W=new D(0,R*.35+R*.15,0).applyEuler(new di(O,0,H));y.add(new pi(N*.9,R*.3,6),fe(G,"#ffffff",.5),[x+W.x,S+R*.35+W.y,P+W.z],[O,0,H])};a(r,0,1,1,3.4,.7,"#4ee6cf"),a(r,.8,.9,1.3,1.9,.42,"#ff7ac2",.15,-.35),a(r,-.8,.9,1.2,2.1,.42,"#8fb0ff",.1,.35),a(r,.1,.9,1.9,1.5,.34,"#ffd34d",.45,0);let o=new Le(new Ue().kit(r,[0,0,.3],[0,0,0],.7).build(),ai);o.castShadow=o.receiveShadow=!0,o.userData.mid=1;let l=new Le(M.tt,new Gn({color:"#9ffcec"})),c=new Le(M.tt,new Gn({color:"#ffb3e0"}));l.scale.set(1,1,.5),c.scale.set(1.25,1.25,.5);for(let y of[l,c])y.position.set(0,2.5,1);e.push(y=>{l.rotation.set(1.3+Math.sin(y*.6)*.25,y*.5,0),c.rotation.set(1.7+Math.cos(y*.5)*.3,-y*.4,.3)});for(let y of pn.filter(x=>x.n>2)){let x=y.id===3?"#4ee6cf":"#ff8fd0";n.add(M.c,"#3b2a80",[y.x,.05,y.z],[0,0,0],[y.r,.1,y.r]).add(M.c,"#4c38a0",[y.x,.07,y.z],[0,0,0],[y.r*.86,.1,y.r*.86]),t.add(M.tt,x,[y.x,.13,y.z],[Math.PI/2,0,0],[y.r*.95,y.r*.95,1]);for(let S=0;S<y.id;S++){let P=S/y.id*6.283+Math.PI/y.id;t.add(M.d,x,[y.x+Math.sin(P)*y.r*.66,.125,y.z+Math.cos(P)*y.r*.66],[-Math.PI/2,0,0],.28)}Ng(t,y.id,x,y.x,y.z,.14,.9)}for(let y of cs){n.add(M.t,"#ffd34d",[y.x,.28,y.z],[Math.PI/2,0,0],[y.r,y.r,1.1]).add(M.c,"#2a1c66",[y.x,.25,y.z],[0,0,0],[y.r*.97,.08,y.r*.97]),t.add(M.tt,"#ffe89a",[y.x,.31,y.z],[Math.PI/2,0,0],.9).add(M.star,"#ffe89a",[y.x,.31,y.z],[-Math.PI/2,0,0],[.42,.42,.1]);for(let x=0;x<6;x++){let S=x/6*6.28;n.add(M.c,"#8b6cf0",[y.x+Math.sin(S)*y.r,.12,y.z+Math.cos(S)*y.r],[0,0,0],[.08,.26,.08])}}let h=(y,x,S,P)=>{n.add(M.tap,"#e9defc",[y,.7*S,x],[0,0,0],[.2*S,1.4*S,.2*S]).add(M.half,P,[y,1.3*S,x],[0,0,0],[.95*S,.75*S,.95*S]).add(M.c,fe(P,"#ffffff",.6),[y,1.3*S,x],[0,0,0],[.93*S,.05*S,.93*S]);for(let R=0;R<6;R++){let N=R*1.05+.3;t.add(M.sl,"#fff3c4",[y+Math.sin(N)*.62*S,1.78*S,x+Math.cos(N)*.62*S],[0,0,0],.11*S)}t.add(M.sl,"#fff3c4",[y,2.04*S,x],[0,0,0],.15*S)},u=["#ff6fae","#4aa8ff","#ff9a5c","#3ecfb0"],f=0;for(let y=-2.25;y<=2.25;y+=.27){let x=Math.PI+y;if(Math.abs(y)<.2)continue;let S=20.4+i()*1.4,P=Math.sin(x)*S,R=Math.cos(x)*S;if(f%2)h(P,R,1.5+i()*.9,u[f%4]);else{let N=["#4ee6cf","#8fb0ff","#ff7ac2","#ffd34d"][f/2%4|0];a(n,P,-.1,R,2.6+i()*2,.5,N,(i()-.5)*.3,(i()-.5)*.4),a(n,P+.7,-.1,R+.4,1.4,.3,N,.1,-.4),a(n,P-.6,-.1,R+.3,1.7,.32,N,.1,.35)}f++}for(let[y,x]of[[-15,-3],[15,-3],[-5.6,-12.3],[5.6,-12.3]])h(y,x,1.35,u[f++%4]),Dr.h3.push([y,x,.6]);for(let y=-.9;y<=.9;y+=.17)n.add(M.ico,i()<.5?"#8b6cf0":"#5a3fb8",[Math.sin(y)*21.8,.15,Math.cos(y)*21.8],[y*3,y,0],[.8,.5,.6]);[[-15.5,-10.5,"#ff8fd0"],[-18,3,"#ffd34d"],[18,3,"#4ee6cf"]].forEach(([y,x,S])=>{let P=new Ue;P.add(M.c,"#e8e2ff",[0,.55,0],[0,0,0],[2,1.1,2]).add(M.half,S,[0,1.1,0],[0,0,0],[2,1.8,2]).add(M.t,"#ffffff",[0,1.1,0],[Math.PI/2,0,0],[2,2,1]).add(lt(1,1.4,.3,.45),"#3b2a80",[0,.7,1.95]).add(M.c,"#9aa3b5",[0,3.2,0],[0,0,0],[.04,.8,.04]).add(M.s,"#ff5a7a",[0,3.65,0],[0,0,0],.15);for(let R of[1,-1])P.add(M.s,"#fff3c4",[R*1.15,1.75,1.22],[0,0,0],.34);n.kit(P,[y,0,x],[0,Math.atan2(-y,2-x),0],1.1),Dr.h3.push([y,x,2.3])});{let y=new Ue;y.add(M.s,"#f4f0ff",[0,2.5,0],[0,0,0],[1,2.4,1]).add(M.k,"#ff5a7a",[0,4.55,0],[0,0,0],[.62,1,.62]).add(M.c,"#4aa8ff",[0,3.1,.75],[Math.PI/2,0,0],[.36,.4,.36]).add(M.t,"#ffd34d",[0,3.1,.95],[0,0,0],[.38,.38,.5]);for(let x=0;x<4;x++){let S=x/4*6.283+.78;y.add(M.s,"#ff5a7a",[Math.sin(S)*1,.85,Math.cos(S)*1],[0,S,0],[.1,.95,.42])}n.kit(y,[15.5,0,-10.5],[0,-.6,0],1.25),Dr.h3.push([15.5,-10.5,1.8])}let d=new Ue;d.add(M.s,(y,x)=>["#ff9d7a","#ffb98a","#ff8a80","#ffc79a"][Math.abs(Math.floor(x*1.3+Math.sin(y)*.2))%4],[0,0,0],[0,0,.3],5.6).add(new Es(7,10,70),"#ffd9b0",[0,0,0],[-1.25,.25,0]).add(new Es(10.3,11,70),"#ffb3d6",[0,0,0],[-1.25,.25,0]);let m=new Le(d.build(),new Xs({vertexColors:!0,side:si,roughness:1,fog:!1}));m.position.set(-17,13,-46);let g=[];for(let y=0;y<420;y++){let x=i()*6.3,S=i()*1.3,P=80;g.push(Math.sin(x)*Math.cos(S)*P,Math.sin(S)*P-6,Math.cos(x)*Math.cos(S)*P)}let p=new Ye;p.setAttribute("position",new Me(g,3));let _=new xa(p,new Mr({color:"#fff6df",size:2.6,sizeAttenuation:!1,fog:!1}));e.push(y=>{_.rotation.y=y*.006});let v=[];for(let y=0;y<6;y++){let x=new Ue,S=1+i()*1.3;x.add(M.ico,"#5a3fb8",[0,-.6,0],[0,0,0],[1.5*S,1.1*S,1.3*S]).add(M.c,"#8b6cf0",[0,0,0],[0,0,0],[1.45*S,.35,1.3*S]),a(x,0,.1,0,1.3*S,.25*S,["#4ee6cf","#ff7ac2","#ffd34d"][y%3]);let P=new Le(x.build(),ai),R=Math.PI+(y-2.5)*.42;P.position.set(Math.sin(R)*(31+i()*6),2+i()*6,Math.cos(R)*(31+i()*6));let N=P.position.y;e.push(G=>{P.position.y=N+Math.sin(G*.5+y*2)*.6,P.rotation.y=G*.06+y}),v.push(P)}let w=new Ye,b=new Float32Array(180);for(let y=0;y<60;y++){let x=i()*6.3,S=i()*20;b[y*3]=Math.sin(x)*S,b[y*3+1]=.4+i()*3.4,b[y*3+2]=Math.cos(x)*S}w.setAttribute("position",new _n(b,3));let E=new xa(w,new Mr({color:"#b8fff0",size:.11,transparent:!0,opacity:.9}));return e.push(y=>{E.position.y=Math.sin(y*.7)*.35,E.rotation.y=y*.02}),l.userData.mid=c.userData.mid=1,[o,l,c,m,_,E,...v]}function Ug(n){let t=Yd[n],e=new ws;e.background=qd(t.sky),e.fog=new go(t.fog,34,80),Zd(e,t,15);let i=new Ue,s=new Ue,r=[],a=$i(n==="h3"?11:7),o=(n==="h3"?n2:t2)(i,s,r,a);KS(i,t.stairs,fe(t.stairs,"#ffffff",.35)),jS(i,s,n);let l=new Le(i.build(),ai);l.receiveShadow=!0,l.castShadow=!0;let c=new Le(s.build(),vg);e.add(l,c,...o);let h=Xd(t);h.position.set(Ig.x,1.5,Ig.z-.6),e.add(h),r.push(d=>{h.userData.spin.rotation.z=-d*1.1});let u=Dr[n],f=o.filter(d=>d.userData.mid);return{scene:e,update:d=>{for(let m of r)m(d)},mid(d){for(let m of f)m.visible=d},fix(d){for(let[p,_,v]of u){let w=d.x-p,b=d.z-_,E=Math.hypot(w,b),y=v+.45;if(E<y){let x=y/(E||.01);d.x=p+w*x,d.z=_+b*x}}d.z<-10.2&&Math.abs(d.x)<2.6&&(Math.abs(d.x)>1.75&&(d.x=Math.sign(d.x)*(Math.abs(d.x)<2.1?1.75:2.65)),d.z<-15.3&&(d.z=-15.3));let m=Math.hypot(d.x,d.z),g=Wd-3.2;return m>g&&(d.x*=g/m,d.z*=g/m),d}}}function Fg(){let n=new Ue;n.add(lt(.95,.5,.65,.07),"#b5713c",[0,.27,0]).add(M.c,"#c98448",[0,.52,0],[0,0,Math.PI/2],[.325,.93,.325]);for(let e of[-.33,0,.33])n.add(lt(.09,.54,.69,.02),"#ffc933",[e,.27,0]).add(M.c,"#ffc933",[e,.52,0],[0,0,Math.PI/2],[.345,.09,.345]);n.add(lt(.2,.22,.1,.04),"#ffe27a",[0,.46,.34]),n.add(M.star,"#ffe14a",[0,1.35,0],[0,0,0],.26);let t=new Le(n.build(),ai);return t.castShadow=!0,t}function Og(){let n=new An,t=new Le(new ii(.85,.09,8,36),new Gn({color:"#ff3b4e"}));t.rotation.x=Math.PI/2,t.position.y=.1;let e=new Le(new pi(.2,.38,4),new Gn({color:"#ff3b4e"}));return e.rotation.x=Math.PI,e.name="a",n.add(t,e),n}var Qe="#ffffff",un="#2b2b40",Ai="#ffc933",Ua="#c98b4f",Jd=(n,t,e,i,s,r=.05)=>{for(let a of[1,-1])for(let o of[1,-1])n.add(M.c,s,[a*(t/2-r*1.6),i/2,o*(e/2-r*1.6)],[0,0,0],[r,i,r])},sl=n=>String(n).split("!")[0]+"!5",Ge=[{n:"מיטה",g:0,s:[1.7,2.6],c:5,b(n,t,e,i){n.add(lt(1.7,.45,2.6,.1),"#fff6e6",[0,.3,0]).add(lt(1.66,.34,1.75,.16),t,[0,.6,.42]).add(lt(1.2,.3,.6,.14),Qe,[0,.68,-.88]).add(lt(1.8,1.3,.2,.3),i,[0,.65,-1.3])}},{n:"מיטת קומתיים",g:0,s:[1.7,2.6],c:6,b(n,t,e,i){for(let s of[0,1.45])n.add(lt(1.7,.25,2.6,.08),"#fff6e6",[0,s+.35,0]).add(lt(1.62,.26,1.7,.12),s?e:t,[0,s+.55,.4]).add(lt(1.1,.22,.5,.1),Qe,[0,s+.58,-.9]);for(let s of[1,-1])for(let r of[1,-1])n.add(M.c,i,[s*.8,1.15,r*1.25],[0,0,0],[.07,2.3,.07]);for(let s=0;s<5;s++)n.add(M.c,i,[.95,.35+s*.33,.75],[Math.PI/2,0,0],[.035,.5,.035]);for(let s of[.5,1])n.add(M.c,i,[.95,.95,s],[0,0,0],[.04,1.9,.04])}},{n:"ספה",g:0,s:[2.2,1],c:9,b(n,t,e,i){n.add(lt(2.2,.45,1,.16),i,[0,.3,0]).add(lt(2.2,.85,.32,.16),t,[0,.7,-.36]);for(let s of[1,-1])n.add(lt(.3,.7,1,.14),t,[s*.97,.42,0]).add(lt(.8,.24,.72,.1),e,[s*.41,.6,.1]);n.add(M.heart,Qe,[.5,.85,0],[-.3,0,.2],.2)}},{n:"כורסה",g:0,s:[1.1,1],c:10,b(n,t,e,i){n.add(lt(1.1,.45,1,.16),i,[0,.3,0]).add(lt(1.05,1,.3,.2),t,[0,.75,-.36]).add(lt(.66,.24,.7,.1),e,[0,.6,.08]);for(let s of[1,-1])n.add(lt(.24,.66,.95,.11),t,[s*.46,.42,0])}},{n:"שולחן",g:0,s:[1.5,.95],h:.82,c:11,b(n,t,e,i){n.add(lt(1.5,.12,.95,.05),t,[0,.76,0]),Jd(n,1.5,.95,.72,i,.06)}},{n:"כיסא",g:0,s:[.6,.6],c:2,b(n,t,e,i){n.add(lt(.6,.1,.6,.04),t,[0,.46,0]).add(lt(.56,.55,.08,.1),t,[0,.82,-.26]),Jd(n,.6,.6,.44,i,.04)}},{n:"מחשב",g:0,s:[1.5,.8],c:6,b(n,t,e,i){n.add(lt(1.5,.1,.8,.04),"#fff6e6",[0,.76,0]),Jd(n,1.5,.8,.72,"#c9b8a0",.05),n.add(lt(.9,.56,.07,.06),un,[0,1.2,-.2]).add(lt(.8,.46,.03,.04),sl(e),[0,1.2,-.155]).add(M.c,un,[0,.88,-.2],[0,0,0],[.05,.2,.05]).add(lt(.6,.05,.2,.03),t,[-.05,.84,.16]).add(M.s,t,[.45,.85,.16],[0,0,0],[.06,.04,.08]).add(M.heart,Qe,[0,1.2,-.13],[0,0,0],[.1,.1,.03])}},{n:"ספרייה",g:0,s:[1.3,.45],c:11,b(n,t,e,i){n.add(lt(1.3,1.9,.1,.04),i,[0,.95,-.17]);for(let r=0;r<4;r++)n.add(lt(1.3,.07,.45,.02),t,[0,.05+r*.6,0]);for(let r of[1,-1])n.add(lt(.07,1.9,.45,.02),t,[r*.62,.95,0]);let s=["#ff6b6b","#ffcf4a","#4aa8ff","#5fbf6a","#c77dff","#ff9a3d"];for(let r=0;r<3;r++)for(let a=0;a<7;a++)(a*3+r)%8&&n.add(lt(.12,.36+(a*7+r)%3*.05,.28,.02),s[(a+r*2)%6],[-.5+a*.155,.28+r*.6+(a*7+r)%3*.025,.02])}},{n:"ארון",g:0,s:[1.4,.6],c:1,b(n,t,e,i){n.add(lt(1.4,2.1,.6,.08),t,[0,1.07,0]);for(let s of[1,-1])n.add(lt(.62,1.85,.05,.05),e,[s*.335,1.1,.3]).add(M.sl,Ai,[s*.09,1.05,.36],[0,0,0],.05)}},{n:"פוף",g:0,s:[.9,.9],c:4,b(n,t,e,i){n.add(M.s,t,[0,.3,0],[0,0,0],[.5,.33,.5]).add(M.s,t,[0,.5,-.18],[-.3,0,0],[.38,.32,.26]).add(M.s,e,[0,.46,.1],[0,0,0],[.3,.15,.26])}},{n:"טלוויזיה",g:0,s:[1.7,.5],c:7,q:"up",b(n,t,e,i){n.add(lt(1.7,.42,.5,.07),"#fff6e6",[0,.25,0]).add(lt(1.5,.88,.08,.06),un,[0,1,0]).add(lt(1.38,.76,.03,.04),sl(t),[0,1,.045]).add(M.star,"#ffe14a!5",[-.35,1.05,.06],[0,0,0],[.17,.17,.03]).add(M.s,"#ffffff!5",[.3,.92,.06],[0,0,0],[.2,.1,.02]);for(let s of[1,-1])n.add(lt(.7,.26,.03,.04),i,[s*.4,.25,.25])}},{n:"שידה",g:0,s:[1.1,.55],h:.92,c:10,b(n,t,e,i){n.add(lt(1.1,.9,.55,.07),t,[0,.46,0]);for(let s=0;s<3;s++)n.add(lt(.95,.23,.04,.04),e,[0,.2+s*.27,.28]).add(M.sl,Ai,[0,.2+s*.27,.33],[0,0,0],.04)}},{n:"מקרר",g:0,s:[.85,.75],c:5,b(n,t,e,i){n.add(lt(.85,1.9,.75,.12),t,[0,.97,0]).add(lt(.78,.02,.02,.005),i,[0,1.3,.385]).add(lt(.05,.35,.06,.02),Qe,[-.3,1.52,.41]).add(lt(.05,.5,.06,.02),Qe,[-.3,.9,.41]).add(M.heart,"#ff5d7a",[.15,1.55,.39],[0,0,.2],[.08,.08,.05]).add(M.star,"#ffd34d",[.2,1,.39],[0,0,0],[.09,.09,.05])}},{n:"אוהל",g:1,s:[1.9,1.9],c:1,b(n,t,e,i){n.add(new pi(1.05,1.9,6,1,!0),"#fff3da",[0,.95,0]);for(let s=0;s<3;s++)n.add(new pi(1.07,1.92,6,1,!0,1.05+s*1.5,.75),t,[0,.96,0]);n.add(new pi(.5,1.1,6,1,!0,-.5,1),un,[0,.56,.56],[-.1,0,0],[1,1,.4]).add(M.c,Ua,[0,2,0],[0,0,0],[.03,.5,.03]).add(M.k4,"#ff5d7a",[.14,2.15,0],[0,0,-1.57],[.1,.28,.03])}},{n:"מגלשה",g:1,s:[1,2.4],c:2,q:"up",b(n,t,e,i){n.add(lt(.8,.08,1.9,.03),t,[0,.72,.3],[.62,0,0]);for(let s of[1,-1])n.add(lt(.08,.26,1.9,.03),i,[s*.42,.8,.3],[.62,0,0]).add(M.c,i,[s*.4,.75,-.95],[0,0,0],[.05,1.5,.05]).add(M.c,i,[s*.4,1.6,-.6],[0,0,0],[.04,.6,.04]);n.add(lt(.85,.08,.6,.03),e,[0,1.28,-.7]);for(let s=0;s<4;s++)n.add(M.c,e,[0,.25+s*.28,-1],[0,0,Math.PI/2],[.04,.8,.04])}},{n:"סל עומד",g:1,s:[.9,.9],c:1,q:"ball",b(n,t,e,i){n.add(M.c,un,[0,.06,0],[0,0,0],[.42,.12,.42]).add(M.c,"#9aa3b5",[0,1.2,0],[0,0,0],[.05,2.3,.05]).add(lt(1,.7,.06,.05),Qe,[0,2.3,.06]).add(lt(.4,.3,.03,.02),t,[0,2.24,.1]).add(M.t,t,[0,2.05,.38],[Math.PI/2,0,0],[.25,.25,.4])}},{n:"כדור",g:1,s:[.5,.5],m:1,c:1,q:"ball",b(n,t,e,i){n.add(M.s,t,[0,.25,0],[0,0,0],.25).add(M.t,i,[0,.25,0],[.4,.6,0],[.246,.246,.08]).add(M.t,i,[0,.25,0],[1.9,.2,0],[.246,.246,.08])}},{n:"מכונת משחקים",g:1,s:[.9,.9],c:8,q:"arc",b(n,t,e,i){n.add(lt(.9,1.9,.7,.08),t,[0,.96,-.1]).add(lt(.72,.55,.05,.04),"#6df5e0!5",[0,1.3,.27],[-.15,0,0]).add(lt(.84,.1,.42,.03),i,[0,.9,.36],[.25,0,0]).add(M.sl,"#ff3b5e",[-.2,1.04,.38],[0,0,0],.07).add(M.c,un,[-.2,.98,.38],[0,0,0],[.02,.14,.02]);for(let s=0;s<3;s++)n.add(M.sl,["#ffe14a","#5fdc7a","#4aa8ff"][s],[.05+s*.12,.97,.4],[0,0,0],[.045,.03,.045]);n.add(lt(.8,.22,.06,.04),"#ffe14a!5",[0,1.76,.26]).add(M.star,t,[0,1.76,.3],[0,0,0],[.09,.09,.04])}},{n:"בריכת כדורים",g:1,s:[1.9,1.9],c:10,b(n,t,e,i){n.add(new Kn(.98,.98,.5,24,1,!0),t,[0,.25,0]).add(M.t,i,[0,.5,0],[Math.PI/2,0,0],[.98,.98,.7]).add(M.c,e,[0,.18,0],[0,0,0],[.96,.3,.96]);let s=["#ff6b6b","#ffcf4a","#4aa8ff","#5fdc7a","#c77dff","#ff9a3d"];for(let r=0;r<46;r++){let a=r*2.4,o=Math.sqrt(r/46)*.84;n.add(M.sl,s[r%6],[Math.sin(a)*o,.4+r*7%5*.025,Math.cos(a)*o],[0,0,0],.125)}}},{n:"נדנדה",g:1,s:[1.9,1.1],c:5,b(n,t,e,i){for(let s of[1,-1])for(let r of[1,-1])n.add(M.c,t,[s*.85,1,r*.27],[r*-.26,0,0],[.055,2.05,.055]);n.add(M.c,i,[0,1.98,0],[0,0,Math.PI/2],[.06,1.9,.06]);for(let s of[1,-1])n.add(M.c,"#e8dcc8",[s*.3,1.25,0],[0,0,0],[.02,1.45,.02]);n.add(lt(.75,.08,.35,.03),e,[0,.55,0])}},{n:"טרמפולינה",g:1,s:[1.6,1.6],c:6,q:"boing",b(n,t,e,i){n.add(M.t,t,[0,.36,0],[Math.PI/2,0,0],[.78,.78,.7]).add(M.c,un,[0,.35,0],[0,0,0],[.74,.05,.74]).add(M.star,e,[0,.39,0],[-Math.PI/2,0,0],[.25,.25,.05]);for(let s=0;s<6;s++){let r=s*1.047;n.add(M.c,Qe,[Math.sin(r)*.76,.17,Math.cos(r)*.76],[0,0,0],[.04,.34,.04])}}},{n:"קוביות",g:1,s:[.9,.7],m:1,c:0,b(n,t,e,i){n.add(lt(.36,.36,.36,.04),t,[-.2,.18,0],[0,.3,0]).add(lt(.36,.36,.36,.04),"#ffcf4a",[.22,.18,.05],[0,-.2,0]).add(lt(.36,.36,.36,.04),"#4aa8ff",[0,.54,0],[0,.6,0]).add(M.k4,"#5fbf6a",[0,.88,0],[0,.6,0],[.24,.3,.24])}},{n:"רכבת",g:1,s:[1.7,.5],m:1,c:0,q:"horn",b(n,t,e,i){let s=(r,a)=>{n.add(lt(.46,.26,.34,.05),a,[r,.26,0]);for(let o of[-.13,.13])for(let l of[1,-1])n.add(M.c,un,[r+o,.1,l*.17],[Math.PI/2,0,0],[.09,.05,.09])};s(-.55,t),n.add(lt(.2,.28,.32,.04),i,[-.45,.48,0]).add(M.c,Ai,[-.68,.48,0],[0,0,0],[.06,.22,.06]),s(0,"#ffcf4a"),s(.55,"#4aa8ff"),n.add(M.s,"#ff8fab",[0,.44,0],[0,0,0],.11).add(M.s,"#8fd14f",[.55,.44,0],[0,0,0],.11)}},{n:"ארמון",g:1,s:[1.5,1.1],c:10,b(n,t,e,i){n.add(lt(1.1,.75,.7,.05),t,[0,.38,0]);for(let s of[1,-1])n.add(M.c,e,[s*.6,.6,.12],[0,0,0],[.22,1.2,.22]).add(M.k,i,[s*.6,1.45,.12],[0,0,0],[.3,.55,.3]).add(M.sl,Ai,[s*.6,1.76,.12],[0,0,0],.06);n.add(M.c,e,[0,.95,-.1],[0,0,0],[.26,.7,.26]).add(M.k,i,[0,1.6,-.1],[0,0,0],[.35,.65,.35]).add(M.s,un,[0,.22,.36],[0,0,0],[.17,.27,.03]);for(let s=0;s<4;s++)n.add(lt(.14,.14,.12,.02),t,[-.36+s*.24,.82,.3])}},{n:"חללית",g:1,s:[1,1],c:0,q:"up",b(n,t,e,i){n.add(M.s,"#f4f0ff",[0,1.05,0],[0,0,0],[.42,.95,.42]).add(M.k,t,[0,1.87,0],[0,0,0],[.26,.45,.26]).add(M.c,"#4aa8ff",[0,1.25,.33],[Math.PI/2,0,0],[.15,.2,.15]).add(M.t,Ai,[0,1.25,.42],[0,0,0],[.16,.16,.2]);for(let s=0;s<4;s++){let r=s*1.571+.785;n.add(M.s,t,[Math.sin(r)*.42,.38,Math.cos(r)*.42],[0,r,0],[.05,.4,.18])}n.add(M.k,"#ff9a3d!5",[0,.1,0],[Math.PI,0,0],[.18,.25,.18])}},{n:"דינוזאור",g:1,s:[.9,1.4],c:3,q:"roar",b(n,t,e,i){n.add(M.s,t,[0,.62,0],[.25,0,0],[.34,.4,.55]).add(M.s,t,[0,1.2,.42],[.5,0,0],[.15,.42,.17]).add(M.s,t,[0,1.55,.66],[0,0,0],[.2,.18,.28]).add(M.s,e,[0,.55,.2],[0,0,0],[.24,.3,.36]).add(M.k,t,[0,.5,-.68],[-1.9,0,0],[.18,.7,.16]);for(let s of[1,-1]){for(let r of[.22,-.24])n.add(M.s,t,[s*.2,.2,r],[0,0,0],[.11,.22,.12]);n.add(M.sl,un,[s*.13,1.62,.84],[0,0,0],.04)}for(let s=0;s<6;s++)n.add(M.k4,i,[0,1.5-s*.2-(s>2?(s-2)*.02:0),.42-s*.2],[-.6,0,0],[.06,.2,.07])}},{n:"דובי",g:1,s:[.6,.55],m:1,c:11,q:"up",b(n,t,e,i){n.add(M.s,t,[0,.25,0],[0,0,0],[.24,.25,.2]).add(M.s,e,[0,.24,.12],[0,0,0],[.15,.17,.1]).add(M.s,t,[0,.62,.02],[0,0,0],.21).add(M.s,e,[0,.56,.18],[0,0,0],[.1,.08,.08]).add(M.sl,un,[0,.6,.26],[0,0,0],.03);for(let s of[1,-1])n.add(M.s,t,[s*.16,.8,0],[0,0,0],.08).add(M.s,t,[s*.24,.32,.06],[0,0,s*.7],[.07,.15,.07]).add(M.s,t,[s*.15,.08,.18],[0,0,0],[.09,.09,.14]).add(M.sl,un,[s*.08,.67,.19],[0,0,0],.03);n.add(M.heart,"#ff5d7a",[0,.27,.23],[0,0,0],[.07,.07,.04])}},{n:"פסנתר",g:2,s:[1.5,.75],c:13,q:"piano",b(n,t,e,i){n.add(lt(1.5,1.05,.5,.06),t,[0,.65,-.12]).add(lt(1.5,.12,.38,.04),i,[0,.62,.26]).add(lt(1.36,.05,.26,.02),Qe,[0,.7,.28]);for(let s=0;s<9;s++)s%7!==2&&s%7!==6&&n.add(lt(.06,.05,.15,.01),un,[-.58+s*.146,.74,.22]);for(let s of[1,-1])n.add(lt(.1,.58,.1,.03),i,[s*.66,.3,.36]);n.add(lt(.5,.3,.03,.02),Qe,[0,1.35,.06],[-.2,0,0])}},{n:"תופים",g:2,s:[1.5,1.2],c:0,q:"drum",b(n,t,e,i){let s=(r,a,o,l,c,h=0)=>n.add(M.c,t,[r,a,o],[h,0,0],[l,c,l]).add(M.c,Qe,[r+0,a+(h?0:c/2+.01),o+(h?c/2+.01:0)],[h,0,0],[l*.94,.02,l*.94]);s(0,.4,0,.38,.42,Math.PI/2),s(-.5,.5,.25,.2,.22),s(.5,.45,.25,.24,.34),s(-.2,.95,-.02,.17,.2),s(.22,.95,-.02,.17,.2);for(let r of[1,-1])n.add(M.c,"#9aa3b5",[r*.68,.6,-.25],[0,0,0],[.02,1.2,.02]).add(M.c,Ai,[r*.68,1.2,-.25],[.2,0,r*.15],[.27,.02,.27]);n.add(M.star,Ai,[0,.4,.23],[0,0,0],[.15,.15,.03])}},{n:"גיטרה",g:2,s:[.7,.5],c:1,q:"gtr",b(n,t,e,i){n.add(M.s,t,[0,.36,0],[-.12,0,0],[.27,.3,.08]).add(M.s,t,[0,.66,-.04],[-.12,0,0],[.2,.22,.08]).add(M.c,un,[0,.45,.07],[1.45,0,0],[.08,.02,.08]).add(lt(.08,.75,.05,.02),Ua,[0,1.12,-.08],[-.12,0,0]).add(lt(.14,.2,.05,.03),i,[0,1.55,-.13],[-.12,0,0]).add(M.c,"#9aa3b5",[0,.5,-.2],[.3,0,0],[.02,1,.02])}},{n:"במה",g:2,s:[2,1.5],f:1,c:8,q:"up",b(n,t,e,i){n.add(lt(2,.16,1.5,.06),t,[0,.08,0]);for(let s=0;s<7;s++)n.add(M.sl,s%2?"#ffe14a!5":"#ff8fd0!5",[-.84+s*.28,.1,.76],[0,0,0],.06);n.add(M.c,un,[0,.7,-.3],[0,0,0],[.02,1.15,.02]).add(M.s,"#9aa3b5",[0,1.32,-.26],[0,0,0],[.08,.11,.08]).add(M.star,Ai,[0,.17,.25],[-Math.PI/2,0,0],[.3,.3,.03])}},{n:"כדור דיסקו",g:2,s:[.6,.6],c:21,q:"arc",b(n,t,e,i){n.add(M.c,un,[0,.05,0],[0,0,0],[.28,.1,.28]).add(M.c,"#9aa3b5",[0,1,0],[0,0,0],[.03,1.9,.03]).add(M.ico,t,[0,1.9,0],[0,0,0],.36);for(let s=0;s<14;s++){let r=s*2.4,a=-.9+s*.138,o=Math.sqrt(1-a*a);n.add(M.sl,"#ffffff!5",[Math.sin(r)*o*.36,1.9+a*.36,Math.cos(r)*o*.36],[0,0,0],.035)}}},{n:"מנורה",g:3,s:[.6,.6],c:2,b(n,t,e,i){n.add(M.c,Qe,[0,.03,0],[0,0,0],[.28,.06,.28]).add(M.c,Qe,[0,.8,0],[0,0,0],[.04,1.6,.04]).add(M.tap,sl(fe(t,"#ffffff",.55)),[0,1.75,0],[0,0,0],[.38,.5,.38])}},{n:"צמח",g:3,s:[.7,.7],c:1,b(n,t,e,i){n.add(M.tap,t,[0,.28,0],[Math.PI,0,0],[.3,.55,.3]);for(let s=0;s<8;s++){let r=s*.9;n.add(M.s,s%2?"#3fa552":"#57bf63",[Math.sin(r)*.22,.95+s%3*.16,Math.cos(r)*.2],[Math.cos(r)*.5,0,-Math.sin(r)*.6],[.1,.42,.05])}}},{n:"קקטוס",g:3,s:[.5,.5],m:1,c:10,b(n,t,e,i){n.add(M.tap,t,[0,.14,0],[Math.PI,0,0],[.18,.28,.18]).add(M.s,"#4fae5a",[0,.52,0],[0,0,0],[.14,.32,.14]).add(M.s,"#4fae5a",[.18,.55,0],[0,0,-.6],[.06,.14,.06]).add(M.s,"#4fae5a",[-.17,.45,0],[0,0,.7],[.06,.13,.06]);for(let s=0;s<5;s++)n.add(M.sl,"#ff8fd0",[Math.sin(s*1.26)*.06,.84,Math.cos(s*1.26)*.06],[0,0,0],.05)}},{n:"פרחים",g:3,s:[.5,.5],m:1,c:5,b(n,t,e,i){n.add(M.s,t,[0,.17,0],[0,0,0],[.16,.18,.16]).add(M.c,t,[0,.34,0],[0,0,0],[.09,.12,.09]),["#ff6b8a","#ffd34d","#c77dff","#ff9a3d"].forEach((s,r)=>{let a=r*1.57+.4,o=Math.sin(a)*.14,l=Math.cos(a)*.14;n.add(M.c,"#3fa552",[o*.6,.52,l*.6],[l,0,-o],[.014,.34,.014]);for(let c=0;c<5;c++)n.add(M.sl,s,[o+Math.sin(c*1.26)*.06,.7,l+Math.cos(c*1.26)*.06],[0,0,0],[.045,.03,.045]);n.add(M.sl,"#fff3a0",[o,.72,l],[0,0,0],.03)})}},{n:"שטיח עגול",g:3,s:[2.9,2.9],f:1,c:8,b(n,t,e,i){[1.45,1.2,.9].forEach((s,r)=>n.add(M.c,[t,e,i][r],[0,.02+r*.012,0],[0,0,0],[s,.03,s]))}},{n:"שטיח",g:3,s:[2.6,1.7],f:1,c:0,b(n,t,e,i){n.add(lt(2.6,1.7,.04,.1),t,[0,.02,0],[-Math.PI/2,0,0]).add(lt(2.3,1.4,.04,.08),e,[0,.033,0],[-Math.PI/2,0,0]).add(lt(1.9,1,.04,.06),t,[0,.046,0],[-Math.PI/2,0,0])}},{n:"שטיח לב",g:3,s:[2.3,2],f:1,c:10,b(n,t,e,i){n.add(M.heart,t,[0,.03,0],[-Math.PI/2,0,0],[1.1,1.1,.08]).add(M.heart,e,[0,.05,0],[-Math.PI/2,0,0],[.8,.8,.08])}},{n:"שטיח כוכב",g:3,s:[2.3,2.3],f:1,c:2,b(n,t,e,i){n.add(M.star,t,[0,.03,0],[-Math.PI/2,0,0],[1.2,1.2,.08]).add(M.star,e,[0,.05,0],[-Math.PI/2,0,0],[.75,.75,.08])}},{n:"בלונים",g:3,s:[.7,.7],c:0,q:"up",b(n,t,e,i){n.add(lt(.2,.2,.2,.03),Ai,[0,.1,0]),[[t,0,0],["#ffd34d",.28,.25],["#5ec8ff",-.27,.35]].forEach(([s,r,a])=>n.add(M.c,Qe,[r*.5,.95+a*.4,0],[0,0,-r*.35],[.008,1.6,.008]).add(M.s,s,[r,1.95+a*.7,0],[0,0,0],[.26,.31,.26]))}},{n:"גביע כוכב",g:3,s:[.6,.6],c:15,q:"up",b(n,t,e,i){n.add(lt(.6,.5,.6,.06),Qe,[0,.25,0]).add(M.star,t,[0,.98,0],[0,0,0],.45)}},{n:"אקווריום",g:3,s:[1.1,.6],m:1,c:6,q:"bub",b(n,t,e,i){n.add(lt(1.1,.1,.55,.03),i,[0,.05,0]).add(lt(1.04,.62,.5,.05),sl(fe(t,"#bfeaff",.6)),[0,.4,0]).add(lt(1.1,.08,.55,.03),i,[0,.74,0]),[["#ff9a3d",-.25,.45],["#ffe14a",.2,.33],["#ff6fae",.05,.58]].forEach(([s,r,a])=>n.add(M.s,s+"!5",[r,a,.26],[0,0,0],[.1,.065,.03]).add(M.k,s+"!5",[r-.13,a,.26],[0,0,-1.57],[.06,.09,.02]).add(M.sl,un,[r+.05,a+.015,.29],[0,0,0],.015)),n.add(M.s,"#3fa552!5",[.4,.28,.25],[0,0,.1],[.04,.17,.02])}},{n:"גלובוס",g:3,s:[.5,.5],m:1,c:6,b(n,t,e,i){n.add(M.c,Ua,[0,.03,0],[0,0,0],[.18,.06,.18]).add(M.c,Ai,[0,.12,0],[0,0,0],[.025,.14,.025]).add(M.s,t,[0,.42,0],[0,0,0],.23).add(M.t,Ai,[0,.42,0],[0,.4,.3],[.27,.27,.12]),[[.1,.52,.17],[-.14,.4,.15],[.05,.3,.18],[-.05,.6,-.1]].forEach(s=>n.add(M.s,"#5fbf6a",s,[0,0,0],[.09,.07,.06]))}},{n:"טלסקופ",g:3,s:[.8,.8],c:7,b(n,t,e,i){for(let s=0;s<3;s++){let r=s*2.094;n.add(M.c,Ua,[Math.sin(r)*.22,.5,Math.cos(r)*.22],[Math.cos(r)*-.4,0,Math.sin(r)*.4],[.03,1.1,.03])}n.add(M.c,t,[0,1.25,.05],[1.05,0,0],[.11,.8,.11]).add(M.c,Ai,[0,1.45,.4],[1.05,0,0],[.14,.1,.14]).add(M.c,i,[0,1.04,-.32],[1.05,0,0],[.07,.14,.07])}},{n:"עוגה",g:3,s:[.6,.6],m:1,c:10,q:"up",b(n,t,e,i){n.add(M.c,Qe,[0,.03,0],[0,0,0],[.3,.03,.3]).add(M.c,t,[0,.17,0],[0,0,0],[.25,.25,.25]).add(M.c,e,[0,.36,0],[0,0,0],[.18,.17,.18]);for(let s=0;s<8;s++)n.add(M.sl,Qe,[Math.sin(s*.785)*.23,.3,Math.cos(s*.785)*.23],[0,0,0],.045);for(let s=0;s<3;s++)n.add(M.c,["#4aa8ff","#ffcf4a","#5fdc7a"][s],[Math.sin(s*2.1)*.08,.52,Math.cos(s*2.1)*.08],[0,0,0],[.014,.16,.014]).add(M.sl,"#ffb13d!5",[Math.sin(s*2.1)*.08,.63,Math.cos(s*2.1)*.08],[0,0,0],[.02,.035,.02])}},{n:"מיטה לחיה",g:3,s:[1,.9],c:4,b(n,t,e,i){n.add(M.t,t,[0,.15,0],[Math.PI/2,0,0],[.38,.34,.9]).add(M.s,e,[0,.08,0],[0,0,0],[.36,.08,.32]).add(M.s,Qe,[.42,.3,.25],[0,.6,0],[.1,.05,.05])}},{n:"מגדל לחתול",g:3,s:[.9,.8],c:11,b(n,t,e,i){n.add(lt(.9,.1,.8,.04),t,[0,.05,0]).add(M.c,"#e6d3b0",[-.2,.6,0],[0,0,0],[.09,1.1,.09]).add(lt(.6,.1,.55,.05),t,[-.1,1.15,0]).add(M.c,"#e6d3b0",[.2,1.5,0],[0,0,0],[.08,.7,.08]).add(M.t,t,[.15,1.92,0],[Math.PI/2,0,0],[.25,.25,.6]).add(M.s,e,[.15,1.88,0],[0,0,0],[.24,.06,.24]).add(M.c,Qe,[-.35,.95,.1],[0,0,0],[.008,.35,.008]).add(M.sl,"#ff6b8a",[-.35,.75,.1],[0,0,0],.07).add(lt(.42,.42,.4,.1),e,[.18,.3,0]).add(M.s,un,[.18,.28,.2],[0,0,0],[.12,.13,.02])}},{n:"מזרקת שוקולד",g:3,s:[.9,.9],c:11,q:"bub",b(n,t,e,i){n.add(M.c,Qe,[0,.06,0],[0,0,0],[.42,.12,.42]),[[.38,.2],[.28,.55],[.17,.85]].forEach(([s,r])=>n.add(M.tap,t,[0,r,0],[Math.PI,0,0],[s,.14,s]).add(M.c,i,[0,r+.16,0],[0,0,0],[s*.4,.22,s*.4])),n.add(M.s,t,[0,1.08,0],[0,0,0],[.09,.12,.09]);for(let s=0;s<6;s++)n.add(M.s,s%2?"#ff4d6a":"#ffe14a",[Math.sin(s*1.05)*.38,.16,Math.cos(s*1.05)*.38],[0,0,0],.06)}},{n:"עץ אורות",g:3,s:[1,1],c:4,b(n,t,e,i){n.add(M.c,Ua,[0,.2,0],[0,0,0],[.09,.4,.09]),[[.5,.75,.7],[.4,1.2,.62],[.28,1.62,.55]].forEach(([s,r,a])=>n.add(M.k,t,[0,r,0],[0,0,0],[s,a,s]));for(let s=0;s<20;s++){let r=.5+s*.065,a=.5*(1-(r-.45)/1.5)+.02;n.add(M.sl,["#ffe14a!5","#ff6b8a!5","#6df5e0!5","#c79bff!5"][s%4],[Math.sin(s*2.4)*a,r,Math.cos(s*2.4)*a],[0,0,0],.05)}n.add(M.star,"#ffe14a!5",[0,2,0],[0,0,0],.16)}},{n:"חלון",g:4,s:[1.7,1.5],w:1,c:12,b(n,t,e,i,s){n.add(lt(1.7,1.5,.16,.3),t,[0,0,0]).add(lt(1.42,1.22,.04,.22),s==="h3"?"#4a2aa0!5":"#9fdcff!5",[0,0,.1]),s==="h3"?n.add(M.s,"#ffb08a!5",[-.25,.2,.12],[0,0,0],[.26,.26,.02]).add(M.sl,"#ffffff!5",[.3,.25,.13],[0,0,0],.035).add(M.sl,"#ffffff!5",[.45,-.2,.13],[0,0,0],.03):n.add(M.s,"#ffe14a!5",[-.3,.25,.12],[0,0,0],[.2,.2,.02]).add(M.s,"#7ccf5c!5",[.05,-.45,.12],[0,0,0],[.6,.16,.02]),n.add(M.b,t,[0,0,.13],[0,0,0],[.06,1.3,.05]).add(M.b,t,[0,0,.13],[0,0,0],[1.5,.06,.05])}},{n:"תמונת לב",g:4,s:[.9,.9],w:1,c:10,b(n,t,e,i){n.add(lt(.9,.9,.08,.06),Ua,[0,0,0]).add(lt(.76,.76,.04,.03),Qe,[0,0,.04]).add(M.heart,t,[0,-.02,.07],[0,0,0],[.26,.26,.05])}},{n:"קשת בענן",g:4,s:[1.5,.9],w:1,c:19,b(n,t,e,i){["#ff6b6b","#ffb13d","#ffe14a","#5fdc7a","#4aa8ff","#a06bff"].forEach((s,r)=>n.add(new ii(.66-r*.075,.042,6,24,Math.PI),s,[0,-.28,.04]));for(let s of[1,-1])for(let r=0;r<3;r++)n.add(M.sl,Qe,[s*.48+(r-1)*.14,-.28+r%2*.06,.07],[0,0,0],[.13,.1,.07])}},{n:"פוסטר חלל",g:4,s:[1,1.3],w:1,c:1,b(n,t,e,i){n.add(lt(1,1.3,.05,.03),"#1d1450",[0,0,0]).add(M.s,t,[0,.08,.04],[0,0,0],[.28,.28,.04]).add(new Es(.36,.46,30),"#ffe3b0",[0,.08,.09],[-1.1,.3,0]);for(let s=0;s<10;s++)n.add(M.sl,"#ffffff!5",[Math.sin(s*2.4)*.4,Math.cos(s*3.7)*.55,.04],[0,0,0],.018);n.add(lt(.6,.06,.02,.01),Qe,[0,-.5,.04])}},{n:"שעון",g:4,s:[.8,.8],w:1,c:5,q:"tick",b(n,t,e,i){n.add(M.c,t,[0,0,0],[Math.PI/2,0,0],[.4,.1,.4]).add(M.c,Qe,[0,0,.04],[Math.PI/2,0,0],[.33,.06,.33]);for(let s=0;s<12;s++)n.add(M.sl,un,[Math.sin(s*.524)*.27,Math.cos(s*.524)*.27,.08],[0,0,0],s%3?.014:.026);n.add(lt(.03,.2,.02,.008),un,[.05,.07,.09],[0,0,-.6]).add(lt(.025,.26,.02,.008),"#ff4d6a",[-.07,.09,.1],[0,0,.7]).add(M.sl,un,[0,0,.1],[0,0,0],.03)}},{n:"דגלים",g:4,s:[2.6,.6],w:1,c:12,b(n,t,e,i){n.add(M.b,t,[0,.22,0],[0,0,0],[2.6,.025,.025]);for(let s=0;s<7;s++)n.add(M.k4,["#ff6b6b","#ffd34d","#4aa8ff","#5fbf6a","#c77dff"][s%5],[-1.14+s*.38,.02,0],[Math.PI,Math.PI/4,0],[.2,.38,.03])}},{n:"מדף",g:4,s:[1.5,.8],w:1,c:12,b(n,t,e,i){n.add(lt(1.5,.1,.4,.03),t,[0,-.25,.15]),["#ff6b6b","#ffcf4a","#4aa8ff","#5fbf6a","#c77dff"].forEach((s,r)=>n.add(lt(.13,.5-r%3*.06,.28,.02),s,[-.5+r*.155,.05-r%3*.03,.15])),n.add(M.s,"#ffb13d",[.5,-.04,.17],[0,0,0],.17)}},{n:"כוכב ניאון",g:4,s:[1,1],w:1,c:10,b(n,t,e,i){let s=[];for(let r=0;r<10;r++){let a=r%2?.22:.48,o=r*.6283;s.push([Math.sin(o)*a,Math.cos(o)*a])}for(let r=0;r<10;r++){let[a,o]=s[r],[l,c]=s[(r+1)%10],h=Math.hypot(l-a,c-o);n.add(M.c,sl(t),[(a+l)/2,(o+c)/2,.05],[0,0,-Math.atan2(l-a,c-o)],[.035,h+.03,.035])}}},{n:"שרשרת אורות",g:4,s:[3,.6],w:1,c:2,b(n,t,e,i){for(let s=0;s<13;s++){let r=-1.44+s*.24,a=.2-Math.sin(s%4/4*Math.PI)*.2;if(n.add(M.sl,["#ffe14a!5","#ff8fd0!5","#6df5e0!5","#ffb13d!5"][s%4],[r,a-.06,.06],[0,0,0],[.06,.08,.06]),s<12){let o=.2-Math.sin((s+1)%4/4*Math.PI)*.2;n.add(M.c,un,[r+.12,(a+o)/2,.03],[0,0,-Math.atan2(.24,o-a)],[.01,Math.hypot(.24,o-a),.01])}}}},{n:"מראה",g:4,s:[.9,1.4],w:1,c:15,b(n,t,e,i){n.add(M.s,t,[0,0,0],[0,0,0],[.45,.68,.06]).add(M.s,"#d9efff!5",[0,0,.03],[0,0,0],[.37,.59,.05]).add(lt(.06,.5,.01,.02),"#ffffff!5",[-.12,.12,.085],[0,0,-.5])}},{n:"סל על הקיר",g:4,s:[1,1],w:1,c:1,q:"ball",b(n,t,e,i){n.add(lt(1,.72,.06,.06),Qe,[0,.1,0]).add(lt(.42,.32,.03,.02),t,[0,.05,.04]).add(M.t,t,[0,-.14,.3],[Math.PI/2,0,0],[.25,.25,.5])}}],jd=[["🛏️","ריהוט"],["🎪","כיף"],["🎸","מוזיקה"],["🪴","קישוטים"],["🖼️","על הקיר"]],rl=45,i2=[[6.4,5.4],[8.2,6.4],[10,7.6]],Bg=on.filter(n=>n.includes("!")),_u=["#8f7bff","#ffb38a","#8fd6c0","#8fc4ff","#ff9fc6","#ffe08a","#b9a3ff","#c9d3e0","#fff6ea","#5ec6b8","#3f6fd8","#3a3260","#ffd1e3","#cdebb4","#ff7f7f",...Bg],xu=["#e0b17c","#c98d5c","#f1e6d6","#9fb7d9","#d9a5c9","#a9cf9a","#8a5f45","#6f62b8","#ffe3a3","#4b4a63",...Bg],Qd=["חלק","פסים","נקודות","כוכבים","לבבות","עננים","משבצות"],Kd=["קרשים","משבצות","חלק","דשא"],kg=[["✨","רגיל"],["🌞","יום"],["🌅","שקיעה"],["🌙","לילה"],["🍭","סוכריות"]],zg=[null,[[0,"#4fb7f5"],[.6,"#a9e2fb"],[1,"#fff3cf"]],[[0,"#5a3f9e"],[.5,"#ff8a7a"],[1,"#ffd98a"]],[[0,"#070a2a"],[.7,"#1f2a6b"],[1,"#4a55a8"]],[[0,"#ffb3e0"],[.5,"#d9c2ff"],[1,"#b8f0ff"]]],hs=(n,t)=>Math.min(Math.max(n|0,0),t-1),Ei=n=>Ge.findIndex(t=>t.n===n);function Gg(n){return{v:2,s:0,w:n==="h3"?0:5,wp:0,f:0,fp:0,sky:0,it:[[Ei("חלון"),12,1.5,2.3,0],[Ei("מיטה"),n==="h3"?5:1,-2.1,-1.2,0],[Ei("מדף"),12,-.35,2.7,0],[Ei("מנורה"),2,2.7,-2.1,0],[Ei("שטיח עגול"),n==="h3"?8:1,.3,.55,0]]}}function Vg(n,t){if(n&&n.v===2&&Array.isArray(n.it))return vu(al(n),t);let e=Gg(t);if(n){e.w=hs(n.w,8),e.f=hs(n.f,6);let i=s=>n.i>>s&1;i(0)&&e.it.push([Ei("בלונים"),0,-2.5,1.1,0]),i(1)&&e.it.push([Ei("דגלים"),12,-1.1,3.3,1]),i(2)&&e.it.push([Ei("אוהל"),1,-2,1.5,0]),i(3)&&e.it.push([Ei("סל על הקיר"),1,.2,3.3,0],[Ei("כדור"),1,1.35,-1.7,0]),i(4)&&e.it.push([Ei("גביע כוכב"),15,.5,-2.1,0]),i(5)&&e.it.push([Ei("צמח"),1,1.95,-2.15,0])}return e}var Fa=(n,t)=>Math.max(0,Math.round(n)).toString(36).padStart(t,"0").slice(-t),al=n=>"2"+[n.s,n.w,n.wp,n.f,n.fp,n.sky].map(t=>Fa(t,1)).join("")+n.it.slice(0,rl).map(([t,e,i,s,r])=>Fa(t,2)+Fa(e,1)+Fa((i+6.4)*100,2)+Fa((s+6.4)*100,2)+Fa(r,1)).join("");function vu(n,t){if(n=String(n||""),n[0]!=="2")return Gg(t);let e=(s,r)=>parseInt(n.slice(s,s+r),36)||0,i={v:2,s:hs(e(1,1),3),w:hs(e(2,1),_u.length),wp:hs(e(3,1),Qd.length),f:hs(e(4,1),xu.length),fp:hs(e(5,1),Kd.length),sky:hs(e(6,1),zg.length),it:[]};for(let s=7;s+8<=n.length&&i.it.length<rl;s+=8){let r=e(s,2);Ge[r]&&i.it.push([r,hs(e(s+2,1),on.length),e(s+3,2)/100-6.4,e(s+5,2)/100-6.4,hs(e(s+7,1),8)])}return i}function gu(n,t,e){let i=Ge[n],s=on[t]||on[0],r=new Ue;i.b(r,s,fe(s,"#ffffff",.5),fe(s,"#000000",.18),e);let a=new Le(r.build(),ai);return a.castShadow=!i.f,a.receiveShadow=!0,a}function tp(n,t){let e=Yd[n],i=new ws;Zd(i,e,10);let s={scene:i,cfg:t,items:[],id:n},r=null,a=null,o=()=>{[s.W,s.D]=i2[t.s]};o(),s.shell=()=>{o();let c=s.W,h=s.D,u=new Ue,f=c/2-3.2,d=_u[t.w],m=fe(d,"#000000",.1),g=fe(d,"#ffffff",.6),p=xu[t.f],_=fe(p,"#ffffff",.18),v=3.9+t.s*.3;if(r&&(r.removeFromParent(),r.geometry.dispose()),i.background=qd(zg[t.sky]||e.sky),u.add(lt(c,.5,h,.08),fe(p,"#000000",.25),[0,-.27,0]),t.fp===1){let x=Math.round(c/.8),S=Math.round(h/.8);for(let P=0;P<x;P++)for(let R=0;R<S;R++)u.add(M.b,(P+R)%2?p:_,[-c/2+(P+.5)*c/x,-.01,-h/2+(R+.5)*h/S],[0,0,0],[c/x,.05,h/S])}else if(t.fp===0){let y=Math.round(c/.8);for(let x=0;x<y;x++)u.add(M.b,x%2?p:_,[-c/2+(x+.5)*c/y,-.01,0],[0,0,0],[c/y-.02,.05,h-.04])}else if(u.add(M.b,p,[0,-.01,0],[0,0,0],[c-.02,.05,h-.02]),t.fp===3)for(let y=0;y<c*h*2.4;y++){let x=(y*.618%1-.5)*(c-.4),S=((y*.3819+.13*(y%7))%1-.5)*(h-.4);u.add(M.k4,y%3?_:fe(p,"#000000",.12),[x,.05,S],[.2*Math.sin(y),y,.2*Math.cos(y)],[.035,.15,.035])}u.add(lt(c,v,.3,.08),d,[0,v/2-.05,-h/2]).add(M.b,g,[0,.16,-h/2+.17],[0,0,0],[c-.1,.3,.06]).add(lt(h,v,.3,.08),m,[-c/2,v/2-.05,0],[0,Math.PI/2,0]).add(M.b,g,[-c/2+.17,.16,0],[0,0,0],[.06,.3,h-.1]);let w=(y,x,S)=>{let P=(O,H,W,j=0,q=0)=>{u.add(O,H,[y+j,x+q,-h/2+.155],[0,0,0],W)},R=(O,H,W,j=0,q=0)=>{u.add(O,H,[-c/2+.155,x+q,y+j],[0,Math.PI/2,0],W)},N=S?R:P,G=fe(d,"#ffffff",.36);if(t.wp===2&&N(M.d,G,[.11,.11,1]),t.wp===3&&N(M.star,G,[.14,.14,.02]),t.wp===4&&N(M.heart,G,[.13,.13,.02]),t.wp===5)for(let[O,H,W]of[[-.13,0,.11],[0,.04,.15],[.14,0,.11]])N(M.d,G,[W,W*.8,1],O,H)};if(t.wp>1&&t.wp<6)for(let y of[0,1]){let x=(y?h:c)-.7,S=t.wp===5?1.15:.72;for(let P=0,R=.75;R<v-.35;R+=S*.85,P++)for(let N=-x/2+P%2*S/2;N<=x/2;N+=S)w(N,R,y)}if(t.wp===1){let y=fe(d,"#ffffff",.28);for(let x=-c/2+.5;x<c/2-.2;x+=.8)u.add(M.b,y,[x,v/2+.1,-h/2+.15],[0,0,0],[.38,v-.5,.02]);for(let x=-h/2+.6;x<h/2-.1;x+=.8)u.add(M.b,y,[-c/2+.15,v/2+.1,x],[0,0,0],[.02,v-.5,.38])}if(t.wp===6){let y=fe(d,"#ffffff",.28);for(let x=0,S=-c/2+.35;S<c/2-.2;S+=.6,x++)for(let P=0,R=.65;R<v-.3;R+=.6,P++)(x+P)%2&&u.add(M.b,y,[S,R,-h/2+.15],[0,0,0],[.6,.6,.02]);for(let x=0,S=-h/2+.45;S<h/2-.2;S+=.6,x++)for(let P=0,R=.65;R<v-.3;R+=.6,P++)(x+P)%2&&u.add(M.b,y,[-c/2+.15,R,S],[0,0,0],[.02,.6,.6])}let b=e.stairs,E=fe(b,"#ffffff",.35);for(let y=0;y<7;y++)u.add(lt(.62,.3,2.2,.05),y%2?b:E,[f+3.5+y*.6,-.18-y*.36,.9]).add(M.b,fe(b,"#000000",.2),[f+3.5+y*.6,-.6-y*.36,.9],[0,0,0],[.58,.7,2.1]);u.add(lt(3.2,.5,3.4,.1),b,[f+8.9,-2.95,.9]);for(let y of[-.25,2.05])for(let x=0;x<4;x++)u.add(M.c,E,[f+3.4+x*1.35,.35-x*.81,y],[0,0,0],[.05,1,.05]).add(M.sl,"#ffd34d",[f+3.4+x*1.35,.9-x*.81,y],[0,0,0],.1);r=new Le(u.build(),ai),r.castShadow=r.receiveShadow=!0,i.add(r),a||(a=Xd(e),a.rotation.y=-.95,i.add(a)),a.position.set(f+9.6,-2.75,.9),s.path=[[c/2-.5,.95],[f+7.7,.95],[f+9.35,.95]];for(let y=0;y<s.items.length;y++)s.sit(y)};let l=(c,h,u)=>{let[f,d]=Ge[c.it[0]].s,m=-c.it[4]*Math.PI/4,g=h-c.it[2],p=u-c.it[3],_=Math.cos(m),v=Math.sin(m),w=g*_+p*v,b=-g*v+p*_;return[w,b,f/2,d/2,_,v]};s.sit=c=>{let h=s.items[c];if(!h)return;let u=h.it,f=Ge[u[0]],d=h.m,m=s.W,g=s.D;if(f.w){u[4]=u[4]%2;let y=(u[4]?g:m)/2-f.s[0]/2-.12,x=3.5+t.s*.3;u[2]=Math.max(-y,Math.min(y,u[2])),u[3]=Math.max(f.s[1]/2+.4,Math.min(x+.35-f.s[1]/2,u[3])),u[4]?(d.position.set(-m/2+.19,u[3],-u[2]),d.rotation.y=Math.PI/2):(d.position.set(u[2],u[3],-g/2+.19),d.rotation.y=0);return}let p=u[4]*Math.PI/4,_=Math.abs(Math.cos(p)),v=Math.abs(Math.sin(p)),w=(f.s[0]*_+f.s[1]*v)/2,b=(f.s[0]*v+f.s[1]*_)/2;u[2]=Math.max(-m/2+w+.15,Math.min(m/2-w,u[2])),u[3]=Math.max(-g/2+b+.15,Math.min(g/2-b,u[3]));let E=.02;if(f.m){for(let y of s.items)if(y!==h&&Ge[y.it[0]].h){let[x,S,P,R]=l(y,u[2],u[3]);Math.abs(x)<P&&Math.abs(S)<R&&(E=Math.max(E,Ge[y.it[0]].h))}}f.f&&(E=.018+c%6*.004),d.position.set(u[2],E,u[3]),d.rotation.y=p},s.add=c=>{let h={it:c,m:gu(c[0],c[1],n)};return h.m.userData.o=h,i.add(h.m),s.items.push(h),s.sit(s.items.length-1),h},s.paint=(c,h)=>{c.it[1]=h;let u=gu(c.it[0],h,n);c.m.geometry.dispose(),c.m.geometry=u.geometry},s.del=c=>{let h=s.items.indexOf(c);h<0||(s.items.splice(h,1),c.m.removeFromParent(),c.m.geometry.dispose(),s.all())},s.all=()=>{for(let c=0;c<s.items.length;c++)s.sit(c)},s.save=()=>{t.it=s.items.map(c=>c.it)},s.free=c=>{let h=Ge[c],u=s.items.map(d=>d.it);if(h.w){for(let d of[0,1])for(let m of[2.3,3.1,1.5])for(let g=0;g<(d?s.D:s.W)/2-h.s[0]/2;g+=.35)for(let p of[g,-g])if(!u.some(_=>Ge[_[0]].w&&_[4]%2===d&&Math.abs(_[2]-p)<(Ge[_[0]].s[0]+h.s[0])/2&&Math.abs(_[3]-m)<(Ge[_[0]].s[1]+h.s[1])/2))return[p,m,d];return[0,2.3,0]}if(h.f)return[.3,.5,0];let f=Math.hypot(...h.s)/2;for(let d=0;d<400;d++){let m=d*2.4,g=.16*Math.sqrt(d)*1.35,p=.2+Math.sin(m)*g*1.3,_=.3+Math.cos(m)*g;if(!(Math.abs(p)>s.W/2-h.s[0]/2||Math.abs(_)>s.D/2-h.s[1]/2)&&!(p>s.W/2-1.3&&_>-.3)&&!u.some(v=>!Ge[v[0]].w&&!Ge[v[0]].f&&Math.hypot(v[2]-p,v[3]-_)<(f+Math.hypot(...Ge[v[0]].s)/2)*.82))return[p,_,0]}return[0,.5,0]},s.ground=(c,h)=>{let u=s.W/2;if(c<u)return .02;let f=Math.min(Math.floor((c-u)/.6),7);return f>=7?-2.7:-.03-f*.36},s.fix=c=>{for(let h=0;h<2;h++)for(let u of s.items){let f=Ge[u.it[0]];if(f.w||f.f||f.m)continue;let[d,m,g,p,_,v]=l(u,c.x,c.z),w=g*.86+.34,b=p*.86+.34;if(Math.abs(d)<w&&Math.abs(m)<b){let E=d,y=m;w-Math.abs(d)<b-Math.abs(m)?E=Math.sign(d||1)*w:y=Math.sign(m||1)*b,c.x=u.it[2]+E*_-y*v,c.z=u.it[3]+E*v+y*_}}return c.x=Math.max(-s.W/2+.6,Math.min(s.W/2-.4,c.x)),c.z=Math.max(-s.D/2+.65,Math.min(s.D/2-.35,c.z)),c},s.update=c=>{a.userData.spin.rotation.z=-c*1.1;for(let h of s.items)if(h.wob!=null){let u=c-h.wob;if(u>.8)h.wob=null,h.m.scale.set(1,1,1);else{let f=Math.sin(u*18)*.1*(1-u/.8);h.m.scale.set(1-f*.6,1+f,1-f*.6)}}},s.dispose=()=>{r.geometry.dispose();for(let c of s.items)c.m.geometry.dispose()},s.shell();for(let c of t.it.slice())s.add(c.slice());return s.all(),s.save(),s}var sp={};r0(sp,{KID:()=>$e,idle:()=>Mu,reply:()=>Wn});var ip=n=>n[Math.random()*n.length|0],np=[{n:"רובי",f:0,color:"כתום",food:"פיצה",animal:"כלבים",power:"לעוף",play:"אבן נייר ומספריים",job:"לאסוף כוכבים"},{n:"רובינה",f:1,color:"סגול",food:"גלידת תות",animal:"חתולים",power:"לדבר עם חיות",play:"זיכרון",job:"לרקוד"},{n:"גיזמו",f:0,color:"טורקיז",food:"אבטיח",animal:"דינוזאורים",power:"לעצור את הזמן",play:"סולמות ומגלשות",job:"להמציא המצאות"}],Hg={אדומ:"אדום",אדו:"אדום",כחול:"כחול",תכלת:"תכלת",סגול:"סגול",ירוק:"ירוק",ורוד:"ורוד",כתומ:"כתום",צהוב:"צהוב",שחור:"שחור",לבנ:"לבן",חומ:"חום",אפור:"אפור",טורקיז:"טורקיז",זהב:"זהב",כספ:"כסף"},yu={אדום:"כמו תות",כחול:"כמו הים",תכלת:"כמו השמיים",סגול:"כמו ענבים",ירוק:"כמו דשא",ורוד:"כמו מסטיק",כתום:"כמו תפוז",צהוב:"כמו השמש",שחור:"כמו הלילה",לבן:"כמו שלג",חום:"כמו שוקולד",אפור:"כמו רובוט",טורקיז:"כמו בריכה",זהב:"כמו אוצר",כסף:"כמו הירח"},s2=["פיצה","גלידה","פסטה","אבטיח","שוקולד","המבורגר","שניצל","צ׳יפס","ציפס","סושי","פנקייק","תות","בננה","תפוח","במבה","ביסלי","פלאפל","אורז","מרק","קרמבו","עוגה","עוגיות","פופקורנ","מלפפונ","חומוס","לחמ","קורנפלקס","ענבימ","תירס","לזניה"],Zg={כלב:"כלבים",כלבה:"כלבים",חתול:"חתולים",ארנב:"ארנבים",אוגר:"אוגרים",תוכי:"תוכים",צב:"צבים",דג:"דגים",סוס:"סוסים",דינוזאור:"דינוזאורים",דולפינ:"דולפינים",אריה:"אריות",פיל:"פילים",פנדה:"פנדות","חד קרנ":"חדי קרן",נמר:"נמרים",פינגווינ:"פינגווינים",קופ:"קופים",דרקונ:"דרקונים"},Wg=n=>String(n).toLowerCase().replace(/[\u0591-\u05c7]/g,"").replace(/[ךםןףץ]/g,t=>({ך:"כ",ם:"מ",ן:"נ",ף:"פ",ץ:"צ"})[t]).replace(/["״!.,?]/g," ").replace(/\s+/g," ").trim(),Jg=(n,t)=>new RegExp("(^| )[והבלשכמ]{0,2}"+t+"( |$)").test(n);var mn=(n,t)=>t.some(e=>n.includes(e)),$g=(n,t)=>Object.keys(t).sort((e,i)=>i.length-e.length).find(e=>Jg(n,e)),jg=["למה המחשב הלך לרופא? כי היה לו וירוס! 😂","מה אומר קיר אחד לקיר שני? ניפגש בפינה! 😂","מה אמר האפס לשמונה? איזו חגורה יפה! 😂","למה הרובוט לא פוחד? כי יש לו עצבי ברזל! 😂","איזה דג הכי נוצץ? דג זהב! 😂"],r2=[["מה עולה ולא יורד אף פעם?",["גיל"],"הגיל"],["יש לו שיניים אבל הוא לא נושך. מה זה?",["מסרק"],"מסרק"],["מה נהיה רטוב כשהוא מייבש?",["מגבת"],"מגבת"],["יש לו צוואר אבל אין לו ראש. מה זה?",["בקבוק"],"בקבוק"],["כמה שלוקחים ממנו, הוא גדל. מה זה?",["בור","חור"],"בור"]],Xi={color:[40,41,42,43,44,45],pet:[50,51,52,53],food:[60,61,62,63,64],mood:[27,28,29,65],yn:[20,21,23],power:[70,71,72,73],rec:[66,67,68],more:[14,32,74,30],hi:[1,14,27]},ep={},Qg=n=>ep[n]??(ep[n]={ask:null,n:0,said:[]}),$e={},$n=(n,t)=>{let e=t.filter(s=>!n.said.includes(s)),i=ip(e.length?e:t);return n.said.push(i),n.said.length>9&&n.said.shift(),i},dt=(n,t,e=null,i=null)=>(n.ask=e,{t,r:i||{color:Xi.color,pet:Xi.pet,food:Xi.food,mood:Xi.mood,power:Xi.power,rec:Xi.rec,yn:Xi.yn,play:Xi.yn,joke:Xi.yn,riddle:null}[e]||Xi.more});function Ps(n,t){let e=[];$e.color||e.push(["מה הצבע האהוב עליך?","color"]),$e.pet===void 0&&e.push(["יש לך חיה בבית?","pet"]),$e.food||e.push(["מה הכי טעים לך?","food"]),$e.power||e.push(["איזה כוח־על הכי שווה?","power"]),e.push(["בא לך לשחק איתי?","play"],["לספר לך בדיחה?","joke"]);let i=e.filter(r=>r[1]!==n.ask&&r[1]!==n.lastq),s=ip((i.length?i:e).slice(0,3));return n.lastq=s[1],s}var Ze=(n,t,e)=>n.f?e:t;function Nr(n,t,e){let i=$e.color;if($e.color=e,i===e)return dt(n,`נכון, ${e}! זכרתי. 💛`);if(e===t.color){let s=Ps(n,t);return dt(n,`איזה יופי! גם אצלי ${e} במקום הראשון! ${s[0]}`,s[1])}return dt(n,$n(n,[`איזה יופי! ${e} ${yu[e]||""}. אני הכי ${Ze(t,"אוהב","אוהבת")} ${t.color}.`,`וואו, ${e}! אצלי זה ${t.color}. ביחד יוצא צירוף מהמם.`,`${e} זה צבע מעולה! אני על ${t.color}, ${yu[t.color]}.`]))}function Oa(n,t,e){return $e.food=e,t.food.includes(e)?dt(n,`לא ייאמן, גם אני ${Ze(t,"חולה","חולה")} על ${t.food}! 😋`):dt(n,$n(n,[`יאמי, ${e}! אני ${Ze(t,"מעדיף","מעדיפה")} ${t.food}, עם קצת שמן לגלגלים. 😄`,`${e}? עכשיו גם הסוללה שלי רעבה! אצלי זה ${t.food}.`]))}function qg(n,t,e){let i=Zg[e];return i===t.animal?dt(n,`גם אני ${Ze(t,"אוהב","אוהבת")} ${i} הכי בעולם!`):dt(n,$n(n,[`${i} הם חמודים! אני ${Ze(t,"משוגע","משוגעת")} על ${t.animal}.`,`איזה כיף, ${i}! אצלי במקום הראשון ${t.animal}.`]))}function Kg(n,t){return n.ask=null,{t:`יש! אני ${Ze(t,"מת","מתה")} על ${t.play}. בואו לנקודת המשחק!`,r:Xi.more,cmd:14}}function Wn(n,t,e,i="",s=""){let r={...np[n%3],...s?{n:s}:{}},a=Qg(n),o=i?" "+i:"";if(a.n++,!e){let p=Ps(a,r);switch(t){case 0:{let _=$e.color&&Math.random()<.5?` איך הולך עם ה${$e.color}?`.replace(/ איך הולך עם ה(.*)\?/,` זוכר שאוהבים פה ${$e.color}!`.replace("זוכר",Ze(r,"אני זוכר","אני זוכרת"))):"";return dt(a,`היי${o}!${_} מה שלומך?`,"mood")}case 1:return dt(a,$n(a,["מצוין, הסוללה מלאה! ומה איתך?","הכול מצפצף כמו שצריך! ואצלך?"]),"mood");case 2:return dt(a,$e.friend?"אנחנו כבר חברים! 🤝":"ברור! מעכשיו אנחנו חברים. 🤝",($e.friend=1,null));case 3:return dt(a,`תודה${o}! איזה כיף שגם באת. ${p[0]}`,p[1]);case 4:case 5:return dt(a,`ביי${o}! אני ${Ze(r,"מחכה","מחכה")} לך פה. 👋`);case 10:return dt(a,`אני הכי ${Ze(r,"אוהב","אוהבת")} ${r.color}, ${yu[r.color]}! ומה הצבע שלך?`,"color");case 11:return dt(a,`אין לי, אבל אני ${Ze(r,"חולם","חולמת")} על ${r.animal}. ולך?`,"pet");case 12:return dt(a,`${r.food}! ומה הכי טעים לך?`,"food");case 13:return dt(a,`היה כיף! הצלחתי ${r.job}. ואיך היה אצלך?`,"mood");case 15:return dt(a,"לי אין, אני רובוט. 😄 ולך יש?","yn");case 16:return dt(a,`אני ${Ze(r,"משחק","משחקת")} ${r.play}! ומה עושים אצלך?`,"rec");case 17:return dt(a,`${r.power}! ומה הכוח שלך?`,"power");case 20:return Xg(a,r);case 21:return Yg(a,r);case 22:return dt(a,`גם לי לפעמים אין מושג, וזה בסדר. ${p[0]}`,p[1]);case 23:return dt(a,"סבבה, בלי לחץ. אני פה.");case 24:return dt(a,"בכיף! בשביל זה יש חברים.");case 25:return dt(a,"הכול טוב, לא קרה כלום. 💙");case 26:return dt(a,`איזה כיף איתך! ${p[0]}`,p[1]);case 27:return dt(a,`מעולה, זה משמח אותי! ${p[0]}`,p[1]);case 28:return dt(a,"מקווה שיהיה יותר טוב. אולי משחק ישפר את המצב?","play");case 29:return dt(a,`איזה כיף לשמוע! ${p[0]}`,p[1]);case 30:return dt(a,$n(a,["חחח הצחקת לי את הברגים! 😂","חחחח! לספר לך עוד בדיחה?"]),"joke");case 31:return dt(a,"נכון? גם אני התרגשתי! 🤩");case 32:return dt(a,"תודה! גם העיצוב שלך מהמם. 😎");case 33:return dt(a,`נכון שהיא חמודה? אני ${Ze(r,"אוהב","אוהבת")} ${r.animal}.`);case 34:return dt(a,"תודה! גם לך מגיע כל הכבוד. 🏆");case 40:return Nr(a,r,"אדום");case 41:return Nr(a,r,"כחול");case 42:return Nr(a,r,"סגול");case 43:return Nr(a,r,"ירוק");case 44:return Nr(a,r,"ורוד");case 45:return Nr(a,r,"כתום");case 50:return $e.pet="כלב",dt(a,"כלב! איזה כיף לך. הוא אוהב לרוץ אחרי כדור?","yn");case 51:return $e.pet="חתול",dt(a,"חתול! הם מגרגרים כמו מנוע קטן. הוא ישן לך על הכרית?","yn");case 52:return $e.pet="חיה",dt(a,"חיה קטנה! היא בטח מתוקה. מאכילים אותה לבד?","yn");case 53:return $e.pet=null,dt(a,"גם לי אין. אפשר לבחור פה חיה שתלך אחריך!");case 60:return Oa(a,r,"פיצה");case 61:return Oa(a,r,"גלידה");case 62:return Oa(a,r,"פסטה");case 63:return Oa(a,r,"אבטיח");case 64:return Oa(a,r,"שוקולד");case 65:return dt(a,"משעמם? אז בואו נשחק ונתקן את זה!","play");case 66:return dt(a,"כדור! אני תמיד שוער, כי אני מברזל. 😄");case 67:return dt(a,"תופסת! יש פה תופסת אמיתית, בכפתור 🎮.");case 68:return dt(a,"לדבר זה הכי כיף. כמו עכשיו!");case 70:case 71:case 72:case 73:{let _=["לעוף","להיות שקוף","לעצור את הזמן","לדבר עם חיות"][t-70];return $e.power=_,dt(a,_===r.power?`גם אני בחרתי ${_}! צוות מנצח. 🦸`:`${_}? כוח מעולה! אני הייתי ${Ze(r,"בוחר","בוחרת")} ${r.power}.`)}case 74:return dt(a,"חיבוק רובוטי בחזרה! 🤗");case 75:return dt(a,"איזה צירוף מקרים! ✨");default:return dt(a,p[0],p[1])}}let l=Wg(e),c=/\?|^(מה|מי|איכ|למה|איפה|מתי|כמה|האמ|איזה|איזו) /.test(e+" ")||/\?/.test(e)||/^(מה|מי|איכ|למה|איפה|מתי|כמה|האמ|איזה|איזו)( |$)/.test(l);if(mn(l,["לפגוע בעצמ","פוגע בעצמ","פוגעת בעצמ","רוצה למות","לא רוצה לחיות","לא לחיות"]))return dt(a,"זה נשמע ממש כואב, וחשוב שלא להישאר עם זה לבד. 💙 דברו עכשיו עם מבוגר קרוב, או התקשרו לער״ן: 1201.");if(mn(l,["מרביצ","הרביצ","מכה אותי","מכימ אותי","מאיימ","נוגע בי","נגע בי","מפחד בבית","מפחדת בבית","מחרימ","מציקימ לי","מציק לי","מציקה לי"]))return dt(a,"זה נשמע חשוב, וטוב שסיפרת. כדאי לספר עכשיו למבוגר שסומכים עליו. 💙");if(a.ask==="riddle"){let p=a.rid;return a.rid=null,p[1].some(_=>l.includes(Wg(_)))?dt(a,"נכון מאוד! איזה ראש! 🧠 עוד חידה?","riddle?"):mn(l,["לא יודע","ויתור","מוותר","אינ לי מושג"])?dt(a,`התשובה היא ${p[2]}! 😄 עוד חידה?`,"riddle?"):dt(a,`ניסיון יפה! התשובה היא ${p[2]}. עוד חידה?`,"riddle?")}let h=l.match(/(\d{1,3}) ?(\+|-|\*|x|×|כפול|ועוד|פחות|פלוס|מינוס) ?(\d{1,3})/);if(h){let p=+h[1],_=+h[3],v=h[2],w=/\+|ועוד|פלוס/.test(v)?p+_:/-|פחות|מינוס/.test(v)?p-_:p*_;return dt(a,`ביפ בופ… ${w}! חשבון זה הצד החזק שלי. 🔢`)}let u=l.match(/(?:קוראימ לי|השמ שלי(?: הוא)?) ([א-ת]{2,10})/);if(u){let p=(e.match(/(?:קוראים לי|השם שלי(?: הוא)?) ([א-ת׳']{2,10})/)||[])[1]||u[1];$e.name=p;let _=Ps(a,r);return dt(a,`נעים מאוד, ${p}! אני ${r.n}. ${_[0]}`,_[1])}if(mn(l,["איכ קוראימ לכ","מה השמ שלכ","מי אתה","מי את","אתה רובוט","את רובוט"])){let p=Ps(a,r);return dt(a,`אני ${r.n}, ${Ze(r,"רובוט שגר","רובוטית שגרה")} פה בממד ו${Ze(r,"אוהב","אוהבת")} ${r.job}. ${p[0]}`,p[1])}if(mn(l,["בנ כמה אתה","בת כמה את","כמה אתה","כמה את"]))return dt(a,"אני בגרסה 3.0, שזה בערך שלוש שנים של רובוט. 😄");if(mn(l,["איפה אתה גר","איפה את גרה"]))return dt(a,"פה בממד, ליד הטרמפולינה. הכי קפיצי שיש!");if(mn(l,["בדיחה","תצחיק"]))return dt(a,$n(a,jg));if(mn(l,["חידה"]))return t_(a);if(/(עצוב|בוכה|בכיתי|לא טוב לי|באסה|מבאס|קשה לי|נעלב|בודד|געגוע|מתגעגע)/.test(l))return dt(a,$n(a,["אוי, זה באמת מבאס. 💙 לפעמים עוזר לספר לאמא, לאבא או למורה. רוצה שנשחק קצת?","מצטער לשמוע. 💙 אפשר לספר על זה למישהו קרוב. בינתיים, בא לך לשחק איתי?".replace("מצטער",Ze(r,"מצטער","מצטערת"))]),"play");if(/(כועס|עצבנ|מעצבנ)/.test(l))return dt(a,"גם לי לפעמים יוצא עשן מהאוזניים! נשימה עמוקה עוזרת. רוצה לקפוץ בטרמפולינה?","play");if(/(משעממ|משעמם)/.test(l))return dt(a,"בואו נתקן את זה! משחק?","play");if(/(עייפ)/.test(l))return dt(a,"גם אני צריך להיטען לפעמים. 🔋 אולי לנוח רגע?".replace("צריך",Ze(r,"צריך","צריכה")));if(/(מפחד|פוחד)/.test(l))return dt(a,"זה בסדר לפחד, גם רובוטים פוחדים מגשם. 💙 כדאי לספר למישהו גדול.");if(/(חולה|כואב)/.test(l)&&!l.includes("חולה על"))return dt(a,"אוי, החלמה מהירה! כדאי לספר למבוגר אם כואב. 💙");let f=$g(l,Hg),d=s2.find(p=>Jg(l,p)),m=$g(l,Zg);if(c){if(mn(l,["צבע"]))return Wn(n,10,"",i);if(mn(l,["לאכול","אוכל","טעימ"]))return Wn(n,12,"",i);if(mn(l,["חיה","חיות"]))return Wn(n,11,"",i);if(mn(l,["מה שלומ","מה קורה","מה נשמע","מה המצב","איכ אתה","איכ את","מה עניינימ"]))return Wn(n,1,"",i);if(mn(l,["כוח"]))return Wn(n,17,"",i);if(mn(l,["איכ היה"]))return Wn(n,13,"",i);if(mn(l,["מה אתה עושה","מה את עושה","מה עושימ"]))return dt(a,`אני ${Ze(r,"עסוק ב","עסוקה ב")}משימה: ${r.job}. רוצה לשחק איתי?`,"play");if(mn(l,["אוהב","אוהבת"])){if(f)return dt(a,f===r.color?`מאוד! ${f} זה הצבע שלי!`:`${f} יפה, אבל ${r.color} אצלי ראשון. ומה הצבע שלך?`,f===r.color?null:"color");if(d)return dt(a,`${d}? כן! אבל ${r.food} מנצח אצלי. ומה הכי טעים לך?`,"food");if(m)return qg(a,r,m)}if(mn(l,["איכ משחקימ","איכ עושימ","מה עושימ פה","איכ נכנסימ"]))return dt(a,"לוחצים על חבר ובוחרים משחק, או נעמדים על עיגול צבעוני. ויש גם 🎮 למשחקים לכולם!");if(mn(l,["למה"]))return dt(a,"שאלה מצוינת! אין לי תשובה בזיכרון. אולי כדאי לשאול מבוגר ואז לספר לי?");if(mn(l,["כמה","מתי","איפה","מי "]))return dt(a,$n(a,["הממ, את זה אני לא יודע. אבל אני טוב בחשבון, אפשר לבדוק!".replace("יודע",Ze(r,"יודע","יודעת")).replace("טוב",Ze(r,"טוב","טובה")),"אין לי את זה בזיכרון. רוצה לשאול אותי משהו על משחקים?"]))}if(/^(כנ|יאללה|ברור|בטח|סבבה|אוקיי|אוקי|ok|יש$)( |$)/.test(l)&&a.ask&&l.split(" ").length<4)return Xg(a,r);if(/^(לא|אינ לי|אינ|ממש לא)( |$)/.test(l)&&a.ask&&l.split(" ").length<4)return Yg(a,r);if(/(לשחק|משחק|נשחק)/.test(l)&&!/(אוהב|שיחקתי)/.test(l))return Kg(a,r);if(/^(היי|הי|שלומ|אהלנ|בוקר טוב|ערב טוב|הלו|hi|hello)/.test(l))return Wn(n,0,"",i);if(/(ביי|להתראות|לילה טוב|הולכת|הולכ ל|צריכ ללכת|צריכה ללכת)/.test(l))return Wn(n,4,"",i);if(/(תודה)/.test(l))return Wn(n,24,"",i);if(/(סליחה)/.test(l))return Wn(n,25,"",i);if(/(חחח|חח$|😂|🤣)/.test(e))return Wn(n,30,"",i);if(u=l.match(/(?:^| )יש לי (.+)/),u){if(m)return $e.pet=m,dt(a,`${m}! איזה כיף לך. איך קוראים לחיה?`,"petname");let p=(e.match(/יש לי (.{2,24})/)||[])[1];return dt(a,`איזה יופי! ${p?p.replace(/[?!.]+$/,""):"זה"} זה משהו ששווה לספר עליו. מה הכי כיף בזה?`,"more")}if(a.ask==="petname"){let p=e.replace(/(קוראים (לו|לה)|השם (שלו|שלה)( הוא| היא)?|זה)/g,"").replace(/[^א-תA-Za-z׳' ]/g,"").trim().split(" ")[0];if(p)return $e.petn=p,dt(a,`${p}! שם מהמם. תמסרי ליטוף ממני!`.replace("תמסרי ליטוף","ליטוף גדול"))}if(/(לא אוהב|לא אוהבת|שונא|שונאת) /.test(l))return dt(a,d?`גם אני לא ${Ze(r,"משתגע","משתגעת")} על הכול. ומה כן טעים לך?`:"מותר לא לאהוב, לכל אחד יש טעם אחר. ומה כן?",d?"food":"more");if(f&&(a.ask==="color"||mn(l,["צבע","אוהב"])||l.split(" ").length<4))return Nr(a,r,Hg[f]);if(d&&(a.ask==="food"||mn(l,["אוהב","טעימ","אכלתי","אוכל"])||l.split(" ").length<4))return Oa(a,r,{פופקורנ:"פופקורן",מלפפונ:"מלפפון",לחמ:"לחם",ענבימ:"ענבים",ציפס:"צ׳יפס"}[d]||d);if(m)return qg(a,r,m);if(u=l.match(/(?:אני )?(?:ממש |מאוד |הכי )?(?:אוהב|אוהבת|מתה על|מת על|חולה על) (.+)/),u){let p=(e.match(/(?:אוהבת|אוהב|מתה על|מת על|חולה על) (?:את )?(.{2,26})/)||[])[1]?.replace(/[?!.]+$/,"");return p&&!/^(אותך|אותכ)/.test(p)?($e.like=p,dt(a,$n(a,[`${p}? איזה כיף! מה הכי טוב בזה?`,`גם אני ${Ze(r,"רוצה","רוצה")} לנסות: ${p}! איך התחלת?`]),"more")):dt(a,"גם אני אותך! 💛 חברים לנצח.")}if(u=l.match(/אני (?:בנ|בת) (\d{1,2})/),u)return dt(a,`${u[1]}! גיל מעולה. אני רק בגרסה 3.0. 😄`);if(/(ניצחתי|הצלחתי|קיבלתי|למדתי)/.test(l))return dt(a,$n(a,["כל הכבוד! 🏆 איך הרגשת?","וואו, זה הישג! איך עשית את זה?"]),"more");if(/(הפסדתי|לא הצלחתי|נכשלתי)/.test(l))return dt(a,"קורה לכולם, גם לרובוטים. בפעם הבאה ילך יותר טוב! רוצה להתאמן איתי?","play");if(/(הלכתי|הייתי|נסענו|נסעתי|היינו|ראיתי|עשיתי|בניתי|ציירתי|שיחקתי)/.test(l))return dt(a,$n(a,["וואו, נשמע מעניין! ומה היה החלק הכי כיפי?","איזה כיף! מה הכי אהבת שם?"]),"more");if(/(יפה|חמוד|מגניב|מהממ|אלופ|חכמ)/.test(l))return Wn(n,32,"",i);if(/(טיפש|מעצבנ|מסריח|מכוער|גרוע)/.test(l))return dt(a,"אאוץ׳, זה קצת מעליב. בוא נדבר יפה ונמשיך לשחק?".replace("בוא נדבר","אולי נדבר"),"play");if(/(כיפ|מעולה|טוב|סבבה|אחלה|מצוינ|בסדר|שמח)/.test(l)){let p=Ps(a,r);return dt(a,`איזה כיף לשמוע! ${p[0]}`,p[1])}if(a.ask==="more"||a.ask==="rec")return dt(a,$n(a,["וואו, עכשיו הבנתי! תודה שסיפרת לי.","מעניין! שמרתי את זה בזיכרון. 💾","נשמע ממש כיף! אני רוצה לנסות גם."]));if(a.ask==="power")return $e.power=e,dt(a,`כוח מעולה! אני הייתי ${Ze(r,"בוחר","בוחרת")} ${r.power}.`);let g=Ps(a,r);return dt(a,$n(a,[`לא בטוח שהבנתי עד הסוף, אני עוד לומד. ${g[0]}`.replace("לומד",Ze(r,"לומד","לומדת")),`הממ, המילים האלה חדשות לי! ${g[0]}`,`אפשר להסביר לי במילים אחרות? או לבחור נושא: ${g[0]}`]),g[1])}function t_(n){let t=ip(r2.filter(e=>e!==n.lr));return n.lr=n.rid=t,n.ask="riddle",{t:"חידה! "+t[0],r:[22]}}function Xg(n,t){let e=n.ask;if(e==="play")return Kg(n,t);if(e==="joke")return dt(n,$n(n,jg));if(e==="riddle?")return t_(n);if(e==="pet")return dt(n,"איזה כיף! איזו חיה?","pet");if(e==="yn")return dt(n,$n(n,["וואו, נהדר!","איזה כיף! ידעתי."]));if(e==="mood"){let s=Ps(n,t);return dt(n,`מעולה! ${s[0]}`,s[1])}let i=Ps(n,t);return dt(n,`יופי! ${i[0]}`,i[1])}function Yg(n,t){let e=n.ask;if(e==="play"||e==="joke")return dt(n,"סבבה, אולי אחר כך. אפשר סתם לדבר!");if(e==="riddle?")return dt(n,"בסדר, החידות מחכות לך.");if(e==="pet")return $e.pet=null,dt(n,"גם לי אין. אפשר לבחור פה חיה שתלך אחריך!");if(e==="yn")return dt(n,"הבנתי! גם זה בסדר גמור.");let i=Ps(n,t);return dt(n,`הבנתי. אז נדבר על משהו אחר: ${i[0]}`,i[1])}function Mu(n,t){let e=np[n%3]||np[0],i=Qg(n),s=[];return t.near&&(s.push(t.name?`היי ${t.name}!`:"היי!",`בא לך לשחק ${e.play}?`),t.pet&&s.push(`איזו חיה חמודה יש לך${t.petn?", "+t.petn:""}!`.replace(/יש לך, (.*)!/,"! היי $1").replace("חמודה !","חמודה!")),$e.color&&s.push(`${$e.color} ${yu[$e.color]||""}… עדיין ${Ze(e,"זוכר","זוכרת")}!`)),t.go&&s.push(`אני ${Ze(e,"הולך","הולכת")} ל${t.go}!`),s.length?$n(i,s):null}var e_="10.12.2",bu={},n_=n=>bu[n]??(bu[n]=new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.onload=t,i.onerror=()=>{delete bu[n],i.remove(),e(new Error("script"))},document.head.append(i)})),i_=(n,t)=>Promise.race([n,new Promise((e,i)=>setTimeout(()=>i(new Error("timeout")),t))]),rp;async function a2(n,t){await i_((async()=>{await n_("../lib/firebase-app-compat.js?"+e_),await n_("../lib/firebase-database-compat.js?"+e_)})(),12e3),rp??(rp=firebase.initializeApp(n,"memad"));let e=rp.database(),i=r=>e.ref(t+"/"+r),s=()=>{};return{set:(r,a)=>i(r).set(a),update:(r,a)=>i(r).update(a),remove:r=>i(r).remove().catch(s),once:r=>i(r).once("value").then(a=>a.val()),child(r,a,o,l){let c=i(r),h=d=>a(d.key,d.val()),u=d=>o(d.key,d.val()),f=d=>l(d.key);return c.on("child_added",h),c.on("child_changed",u),c.on("child_removed",f),()=>{c.off("child_added",h),c.off("child_changed",u),c.off("child_removed",f)}},val(r,a){let o=i(r),l=c=>a(c.val());return o.on("value",l),()=>o.off("value",l)},disc:(r,a)=>{try{i(r).onDisconnect().set(a===void 0?null:a)}catch{}},undisc:r=>{try{i(r).onDisconnect().cancel()}catch{}},conn(r){let a=e.ref(".info/connected"),o=l=>r(!!l.val());return a.on("value",o),()=>a.off("value",o)}}}function o2(n){let t="memad-net",e=()=>{try{return JSON.parse(localStorage.getItem(t)||"{}")}catch{return{}}},i=new Set,s=(c,h)=>h.split("/").reduce((u,f)=>u&&u[f],c),r=c=>n+"/"+c,a=()=>{let c=e();i.forEach(h=>h(c))};addEventListener("storage",c=>{c.key===t&&a()});let o=(c,h)=>{let u=e(),f=r(c).split("/"),d=u,m=[];for(let p of f.slice(0,-1))m.push([d,p]),d=d[p]=d[p]&&typeof d[p]=="object"?d[p]:{};let g=f.at(-1);h==null?delete d[g]:d[g]=h;for(let[p,_]of m.reverse())Object.keys(p[_]).length||delete p[_];localStorage.setItem(t,JSON.stringify(u)),setTimeout(a)},l={};return addEventListener("pagehide",()=>{for(let c in l)o(c,l[c])}),{set:async(c,h)=>o(c,h),update:async(c,h)=>{for(let u in h)o(c+"/"+u,h[u])},remove:async c=>o(c,null),once:async c=>s(e(),r(c))??null,child(c,h,u,f){let d={},m=g=>{let p=s(g,r(c))||{};for(let _ in d)_ in p||f(_);for(let _ in p){let v=JSON.stringify(p[_]);_ in d?d[_]!==v&&u(_,p[_]):h(_,p[_])}d=Object.fromEntries(Object.entries(p).map(([_,v])=>[_,JSON.stringify(v)]))};return i.add(m),m(e()),()=>i.delete(m)},val(c,h){let u,f=d=>{let m=s(d,r(c))??null,g=JSON.stringify(m);g!==u&&(u=g,h(m))};return i.add(f),f(e()),()=>i.delete(f)},disc(c,h){l[c]=h===void 0?null:h},undisc(c){delete l[c]},conn(c){c(!0)}}}async function s_(n,t,e){let i="worlds/"+t,s=e?o2(i):await a2(n,i);return await i_(s.once("players"),9e3),s}var ol=n=>/permission[_ ]denied/i.test(n&&n.code+" "+n.message||"");var us={0:["👋","היי!",[0,1,2]],1:["😊","מה שלומך?",[27,28,13]],2:["🤝","שנהיה חברים?",[20,26,23]],3:["🎉","איזה כיף שבאת!",[24,26]],4:["🏠","אני בדרך הביתה, ביי!",[5]],5:["🌟","ביי, נתראה!",[5]],10:["🎨","מה הצבע האהוב עליך?",[40,41,42,43,44,45]],11:["🐾","יש לך חיה בבית?",[50,51,52,53,21]],12:["😋","מה הכי טעים?",[60,61,62,63,64]],13:["🎒","איך היה היום?",[29,28,65]],14:["🎮","משחקים משהו?",[20,23,37]],15:["📚","יש שיעורי בית?",[20,21,22]],16:["⚽","מה עושים בהפסקה?",[66,67,68]],17:["🚀","איזה כוח־על הכי שווה?",[70,71,72,73]],20:["👍","כן!",[31,26]],21:["🙅","לא",[26,27]],22:["🤷","אין לי מושג",[30]],23:["⏳","עוד מעט",[26]],24:["🙏","תודה!",[26]],25:["💙","סליחה",[27,26]],26:["💛","בכיף!",[24]],27:["😄","הכול טוב!",[31]],28:["😐","ככה ככה",[74,14]],29:["🥳","היה כיף!",[31]],30:["😂","חחחח",[30]],31:["🤩","וואו!",[24]],32:["😎","איזה עיצוב מגניב!",[24,32]],33:["🥰","איזו חיה חמודה!",[24,33]],34:["🏆","כל הכבוד!",[24]],35:["🏃","בואו אחריי!",[20,23]],36:["🤸","בואו לקפוץ בטרמפולינה!",[20,23]],37:["✋","בואו ל״מ־3 יוצא 1״!",[20,23]],38:["🖐️","בואו ל״מ־4 יוצא 1״!",[20,23]],40:["❤️","אדום",[31]],41:["💙","כחול",[31]],42:["💜","סגול",[31]],43:["💚","ירוק",[31]],44:["🩷","ורוד",[31]],45:["🧡","כתום",[31]],50:["🐶","יש לי כלב",[33,31]],51:["🐱","יש לי חתול",[33,31]],52:["🐹","יש לי חיה קטנה",[33,31]],53:["💭","אין לי, אבל בא לי",[31]],60:["🍕","פיצה",[75]],61:["🍦","גלידה",[75]],62:["🍝","פסטה",[75]],63:["🍉","אבטיח",[75]],64:["🍫","שוקולד",[75]],65:["🥱","קצת משעמם",[14]],66:["⚽","כדור",[75]],67:["🏃","תופסת",[75]],68:["💬","סתם מדברים",[75]],70:["🦅","לעוף",[31,75]],71:["👻","להיות שקוף",[31,75]],72:["⏰","לעצור את הזמן",[31,75]],73:["🐾","לדבר עם חיות",[31,75]],74:["🤗","שולחים לך חיבוק",[24]],75:["✨","גם אצלי!",[31]],80:["✌️","בואו לאבן נייר ומספריים!",[26,20,23]],81:["🔢","בואו לחשבון זריז!",[26,20,23]],82:["🔲","בואו לנקודות וריבועים!",[26,20,23]],83:["🔵","בואו לארבע בשורה!",[26,20,23]],84:["💪","בואו למשיכת חבל!",[26,20,23]],85:["🔍","בואו למצוא את השונה!",[26,20,23]],86:["🎲","בואו לסולמות ומגלשות!",[26,20,23]],87:["🙈","בואו למחבואים!",[26,20,23]],88:["🃏","בואו לזיכרון!",[26,20,23]],90:["🏃","מי בא לתופסת?",[20,23]],91:["💎","מי בא לחפש את המטמון?",[20,23]],89:["♟️","בואו לשחק שחמט!",[26,20,23]],92:["🏆","מי בא לטורניר שחמט?",[20,23]]},Ba={80:"rps",81:"math",82:"dots",83:"four",84:"tug",85:"find",86:"ladder",87:"hide",88:"mem",89:"chess"},r_={h3:[["שלום",[0,1,3,2,5,4]],["בואו",[35,36,89,80,81,82,83,84,85,37,38]],["שאלות",[14,10,11,12,13,15,16,17]],["תשובות",[20,21,23,22,24,26,25,27,28]],["כיף",[30,31,32,33,34,74]]],hadar:[["שלום",[0,1,2,5]],["בואו",[35,36,80,86,87,85,83,88,37,38]],["שאלות",[14,10,11,12]],["תשובות",[20,21,24,26]],["כיף",[30,31,33,74]]]},a_={h3:{name:"ממד ה׳3",who:"של כיתה ה׳3",bots:["נובה","פיקסל","קוסמו","זיגי","טופי","ברק"]},hadar:{name:"ממד גן הדר",who:"של גן הדר",voice:!0,bots:["קלמנטינה","לימונצ׳יק","פומלה","תפוזי","אשכול","ליים"]}},l2=["זונה","שרמוט","כוס","זין","חרא","מניאק","מטומט","מפגר","בןזונה","טיז","fuck","shit","bitch","sex","סקס","תחת","הומו","נאצי","היטלר"];function Su(n){n=String(n||"").replace(/[^\u0590-\u05ffA-Za-z׳״'\- ]/g,"").replace(/\s+/g," ").replace(/^[\s-]+|-+\s*$/g,"").trim().slice(0,12);let t=n.toLowerCase().replace(/[^a-zא-ת]/g,"");return l2.some(e=>t===e||e.length>3&&t.includes(e))?"":n}var c2=["זונה","זונות","שרמוט","כוסאמק","כוסעמק","כוסאמא","זיון","זיונ","חרא","מניאק","מטומט","מפגר","אידיוט","דביל","טמבל","סתומ","מכוער","בןזונה","מזדיין","מזדין","שמנה","נאצי","היטלר","התאבד","תתאבד","להתאבד","פורנו","סקס","קקי","fuck","shit","bitch","porn","sex","idiot","stupid"],h2=["זין","הומו","תמות","תמותי","תמותו","טיז","מת","ass","kys"],u2=["כוס אמק","כוס אמא","בן זונה","בת זונה","שונא אותך","שונאת אותך","שונאים אותך","לך תמות","לכי תמותי","סתום ת","סתמי ת","תסתום","תסתמי"],f2={ך:"כ",ם:"מ",ן:"נ",ף:"פ",ץ:"צ"},wu=n=>n.toLowerCase().replace(/[\u0591-\u05c7]/g,"").replace(/[ךםןףץ]/g,t=>f2[t]).replace(/(.)\1{2,}/g,"$1"),d2=c2.map(wu),p2=new Set(h2.filter(n=>n!=="מת").map(wu)),m2=u2.map(wu);function ap(n){let t=String(n||"").replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);if(!t)return{t:"",why:"empty"};if(/\d(?:[\s\-.\/()]*\d){4,}/.test(t)||/@|https?:|www\.|\.(com|co|net|org|il|me)\b/i.test(t))return{t:"",why:"info"};let e=wu(t),i=e.replace(/[^a-z\u05d0-\u05ea ]/g,""),s=i.split(" ").filter(Boolean),r=s.filter(o=>o.length===1).join(""),a=o=>{for(let l=0;l<3&&l<o.length-1;l++){let c=o.slice(l);if(d2.some(h=>c.startsWith(h))||p2.has(c))return!0;if(!"והבלשכמ".includes(o[l]))break}return!1};return s.some(a)||m2.some(o=>(" "+i).includes(" "+o))||r.length>2&&a(r)?{t:"",why:"bad"}:{t,why:""}}function op(n){let t=e=>e.some(i=>n.includes(i));return t(["שחמט","שח מט"])?89:t(["אבן","נייר","מספרי"])?80:t(["חשבון"])?81:t(["ריבוע","נקודות"])?82:t(["ארבע בשורה","4 בשורה"])?83:t(["חבל"])?84:t(["שונה"])?85:t(["סולמות","מגלש"])?86:t(["מחבוא"])?87:t(["זיכרון","זכרון"])?88:t(["טרמפולינ","לקפוץ"])?36:t(["יוצא"])&&t(["4","ארבע"])?38:t(["יוצא"])?37:t(["בוא","תבוא","לבוא","אחרי","אליי","אלי","איתי"])?35:t(["לשחק","משחק"])?14:null}function g2(n){return n!==null?{comment:n,variations:[]}:{variations:[]}}function _2(n,t,e,i,s){let r={move:n,variations:s};return t&&(r.suffix=t),e&&(r.nag=e),i!==null&&(r.comment=i),r}function x2(...n){let[t,...e]=n,i=t;for(let s of e)s!==null&&(i.variations=[s,...s.variations],s.variations=[],i=s);return t}function v2(n,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let i=e.variations[0];if(!i){e.comment=t.marker.comment;break}e=i}}return{headers:n,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function y2(n,t){function e(){this.constructor=n}e.prototype=t.prototype,n.prototype=new e}function za(n,t,e,i){var s=Error.call(this,n);return Object.setPrototypeOf&&Object.setPrototypeOf(s,za.prototype),s.expected=t,s.found=e,s.location=i,s.name="SyntaxError",s}y2(za,Error);function lp(n,t,e){return e=e||" ",n.length>t?n:(t-=n.length,e+=e.repeat(t),n+e.slice(0,t))}za.prototype.format=function(n){var t="Error: "+this.message;if(this.location){var e=null,i;for(i=0;i<n.length;i++)if(n[i].source===this.location.source){e=n[i].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,a=this.location.source+":"+r.line+":"+r.column;if(e){var o=this.location.end,l=lp("",r.line.toString().length," "),c=e[s.line-1],h=s.line===o.line?o.column:c.length+1,u=h-s.column||1;t+=`
 --> `+a+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+lp("",s.column-1," ")+lp("",u,"^")}else t+=`
 at `+a}return t};za.buildMessage=function(n,t){var e={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(u){return Array.isArray(u)?r(u[0])+"-"+r(u[1]):r(u)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function i(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+i(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+i(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+i(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+i(h)})}function a(c){return e[c.type](c)}function o(c){var h=c.map(a),u,f;if(h.sort(),h.length>0){for(u=1,f=1;u<h.length;u++)h[u-1]!==h[u]&&(h[f]=h[u],f++);h.length=f}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+o(n)+" but "+l(t)+" found."};function M2(n,t){t=t!==void 0?t:{};var e={},i=t.grammarSource,s={pgn:Jr},r=Jr,a="[",o='"',l="]",c=".",h="O-O-O",u="O-O",f="0-0-0",d="0-0",m="$",g="{",p="}",_=";",v="(",w=")",b="1-0",E="0-1",y="1/2-1/2",x="*",S=/^[a-zA-Z]/,P=/^[^"]/,R=/^[0-9]/,N=/^[.]/,G=/^[a-zA-Z1-8\-=]/,O=/^[+#]/,H=/^[!?]/,W=/^[^}]/,j=/^[^\r\n]/,q=/^[ \t\r\n]/,at=Dn("tag pair"),J=ye("[",!1),ot=ye('"',!1),St=ye("]",!1),Nt=Dn("tag name"),ie=cn([["a","z"],["A","Z"]],!1,!1),tt=Dn("tag value"),Ct=cn(['"'],!0,!1),Bt=Dn("move number"),qt=cn([["0","9"]],!1,!1),Rt=ye(".",!1),Zt=cn(["."],!1,!1),He=Dn("standard algebraic notation"),jt=ye("O-O-O",!1),de=ye("O-O",!1),Ce=ye("0-0-0",!1),rt=ye("0-0",!1),vt=cn([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),mt=cn(["+","#"],!1,!1),Ot=Dn("suffix annotation"),wt=cn(["!","?"],!1,!1),oe=Dn("NAG"),$t=ye("$",!1),ge=Dn("brace comment"),be=ye("{",!1),Ie=cn(["}"],!0,!1),B=ye("}",!1),ln=Dn("rest of line comment"),_e=ye(";",!1),Be=cn(["\r",`
`],!0,!1),yt=Dn("variation"),en=ye("(",!1),Qt=ye(")",!1),se=Dn("game termination marker"),I=ye("1-0",!1),T=ye("0-1",!1),$=ye("1/2-1/2",!1),ht=ye("*",!1),st=Dn("whitespace"),xt=cn([" ","	","\r",`
`],!1,!1),Tt=function(C,U){return v2(C,U)},et=function(C){return Object.fromEntries(C)},nt=function(C,U){return[C,U]},Mt=function(C,U){return{root:C,marker:U}},zt=function(C,U){return x2(g2(C),...U.flat())},L=function(C,U,k,Q,it){return _2(C,U,k,Q,it)},K=function(C){return C},ut=function(C){return C.replace(/[\r\n]+/g," ")},pt=function(C){return C.trim()},At=function(C){return C},Pt=function(C,U){return{result:C,comment:U}},z=t.peg$currPos|0,ct=[{line:1,column:1}],Kt=z,Gt=t.peg$maxFailExpected||[],X=t.peg$silentFails|0,le;if(t.startRule){if(!(t.startRule in s))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');r=s[t.startRule]}function ye(C,U){return{type:"literal",text:C,ignoreCase:U}}function cn(C,U,k){return{type:"class",parts:C,inverted:U,ignoreCase:k}}function kl(){return{type:"end"}}function Dn(C){return{type:"other",description:C}}function zl(C){var U=ct[C],k;if(U)return U;if(C>=ct.length)k=ct.length-1;else for(k=C;!ct[--k];);for(U=ct[k],U={line:U.line,column:U.column};k<C;)n.charCodeAt(k)===10?(U.line++,U.column=1):U.column++,k++;return ct[C]=U,U}function Ka(C,U,k){var Q=zl(C),it=zl(U),bt={source:i,start:{offset:C,line:Q.line,column:Q.column},end:{offset:U,line:it.line,column:it.column}};return bt}function Xt(C){z<Kt||(z>Kt&&(Kt=z,Gt=[]),Gt.push(C))}function _s(C,U,k){return new za(za.buildMessage(C,U),C,U,k)}function Jr(){var C,U,k;return C=z,U=Gl(),k=Hl(),C=Tt(U,k),C}function Gl(){var C,U,k;for(C=z,U=[],k=to();k!==e;)U.push(k),k=to();return k=V(),C=et(U),C}function to(){var C,U,k,Q,it,bt,Jt;return X++,C=z,V(),n.charCodeAt(z)===91?(U=a,z++):(U=e,X===0&&Xt(J)),U!==e?(V(),k=jr(),k!==e?(V(),n.charCodeAt(z)===34?(Q=o,z++):(Q=e,X===0&&Xt(ot)),Q!==e?(it=Vl(),n.charCodeAt(z)===34?(bt=o,z++):(bt=e,X===0&&Xt(ot)),bt!==e?(V(),n.charCodeAt(z)===93?(Jt=l,z++):(Jt=e,X===0&&Xt(St)),Jt!==e?C=nt(k,it):(z=C,C=e)):(z=C,C=e)):(z=C,C=e)):(z=C,C=e)):(z=C,C=e),X--,C===e&&X===0&&Xt(at),C}function jr(){var C,U,k;if(X++,C=z,U=[],k=n.charAt(z),S.test(k)?z++:(k=e,X===0&&Xt(ie)),k!==e)for(;k!==e;)U.push(k),k=n.charAt(z),S.test(k)?z++:(k=e,X===0&&Xt(ie));else U=e;return U!==e?C=n.substring(C,z):C=U,X--,C===e&&(U=e,X===0&&Xt(Nt)),C}function Vl(){var C,U,k;for(X++,C=z,U=[],k=n.charAt(z),P.test(k)?z++:(k=e,X===0&&Xt(Ct));k!==e;)U.push(k),k=n.charAt(z),P.test(k)?z++:(k=e,X===0&&Xt(Ct));return C=n.substring(C,z),X--,U=e,X===0&&Xt(tt),C}function Hl(){var C,U,k;return C=z,U=Bs(),V(),k=Y(),k===e&&(k=null),V(),C=Mt(U,k),C}function Bs(){var C,U,k,Q;for(C=z,U=eo(),U===e&&(U=null),k=[],Q=Wl();Q!==e;)k.push(Q),Q=Wl();return C=zt(U,k),C}function Wl(){var C,U,k,Q,it,bt,Jt,pe;if(C=z,V(),$l(),V(),U=ql(),U!==e){for(k=nf(),k===e&&(k=null),Q=[],it=Xl();it!==e;)Q.push(it),it=Xl();for(it=V(),bt=eo(),bt===e&&(bt=null),Jt=[],pe=F();pe!==e;)Jt.push(pe),pe=F();C=L(U,k,Q,bt,Jt)}else z=C,C=e;return C}function $l(){var C,U,k,Q,it,bt;for(X++,C=z,U=[],k=n.charAt(z),R.test(k)?z++:(k=e,X===0&&Xt(qt));k!==e;)U.push(k),k=n.charAt(z),R.test(k)?z++:(k=e,X===0&&Xt(qt));if(n.charCodeAt(z)===46?(k=c,z++):(k=e,X===0&&Xt(Rt)),k!==e){for(Q=V(),it=[],bt=n.charAt(z),N.test(bt)?z++:(bt=e,X===0&&Xt(Zt));bt!==e;)it.push(bt),bt=n.charAt(z),N.test(bt)?z++:(bt=e,X===0&&Xt(Zt));U=[U,k,Q,it],C=U}else z=C,C=e;return X--,C===e&&(U=e,X===0&&Xt(Bt)),C}function ql(){var C,U,k,Q,it,bt;if(X++,C=z,U=z,n.substr(z,5)===h?(k=h,z+=5):(k=e,X===0&&Xt(jt)),k===e&&(n.substr(z,3)===u?(k=u,z+=3):(k=e,X===0&&Xt(de)),k===e&&(n.substr(z,5)===f?(k=f,z+=5):(k=e,X===0&&Xt(Ce)),k===e&&(n.substr(z,3)===d?(k=d,z+=3):(k=e,X===0&&Xt(rt)),k===e))))if(k=z,Q=n.charAt(z),S.test(Q)?z++:(Q=e,X===0&&Xt(ie)),Q!==e){if(it=[],bt=n.charAt(z),G.test(bt)?z++:(bt=e,X===0&&Xt(vt)),bt!==e)for(;bt!==e;)it.push(bt),bt=n.charAt(z),G.test(bt)?z++:(bt=e,X===0&&Xt(vt));else it=e;it!==e?(Q=[Q,it],k=Q):(z=k,k=e)}else z=k,k=e;return k!==e?(Q=n.charAt(z),O.test(Q)?z++:(Q=e,X===0&&Xt(mt)),Q===e&&(Q=null),k=[k,Q],U=k):(z=U,U=e),U!==e?C=n.substring(C,z):C=U,X--,C===e&&(U=e,X===0&&Xt(He)),C}function nf(){var C,U,k;for(X++,C=z,U=[],k=n.charAt(z),H.test(k)?z++:(k=e,X===0&&Xt(wt));k!==e;)U.push(k),U.length>=2?k=e:(k=n.charAt(z),H.test(k)?z++:(k=e,X===0&&Xt(wt)));return U.length<1?(z=C,C=e):C=U,X--,C===e&&(U=e,X===0&&Xt(Ot)),C}function Xl(){var C,U,k,Q,it;if(X++,C=z,V(),n.charCodeAt(z)===36?(U=m,z++):(U=e,X===0&&Xt($t)),U!==e){if(k=z,Q=[],it=n.charAt(z),R.test(it)?z++:(it=e,X===0&&Xt(qt)),it!==e)for(;it!==e;)Q.push(it),it=n.charAt(z),R.test(it)?z++:(it=e,X===0&&Xt(qt));else Q=e;Q!==e?k=n.substring(k,z):k=Q,k!==e?C=K(k):(z=C,C=e)}else z=C,C=e;return X--,C===e&&X===0&&Xt(oe),C}function eo(){var C;return C=Yl(),C===e&&(C=A()),C}function Yl(){var C,U,k,Q,it;if(X++,C=z,n.charCodeAt(z)===123?(U=g,z++):(U=e,X===0&&Xt(be)),U!==e){for(k=z,Q=[],it=n.charAt(z),W.test(it)?z++:(it=e,X===0&&Xt(Ie));it!==e;)Q.push(it),it=n.charAt(z),W.test(it)?z++:(it=e,X===0&&Xt(Ie));k=n.substring(k,z),n.charCodeAt(z)===125?(Q=p,z++):(Q=e,X===0&&Xt(B)),Q!==e?C=ut(k):(z=C,C=e)}else z=C,C=e;return X--,C===e&&(U=e,X===0&&Xt(ge)),C}function A(){var C,U,k,Q,it;if(X++,C=z,n.charCodeAt(z)===59?(U=_,z++):(U=e,X===0&&Xt(_e)),U!==e){for(k=z,Q=[],it=n.charAt(z),j.test(it)?z++:(it=e,X===0&&Xt(Be));it!==e;)Q.push(it),it=n.charAt(z),j.test(it)?z++:(it=e,X===0&&Xt(Be));k=n.substring(k,z),C=pt(k)}else z=C,C=e;return X--,C===e&&(U=e,X===0&&Xt(ln)),C}function F(){var C,U,k,Q;return X++,C=z,V(),n.charCodeAt(z)===40?(U=v,z++):(U=e,X===0&&Xt(en)),U!==e?(k=Bs(),k!==e?(V(),n.charCodeAt(z)===41?(Q=w,z++):(Q=e,X===0&&Xt(Qt)),Q!==e?C=At(k):(z=C,C=e)):(z=C,C=e)):(z=C,C=e),X--,C===e&&X===0&&Xt(yt),C}function Y(){var C,U,k;return X++,C=z,n.substr(z,3)===b?(U=b,z+=3):(U=e,X===0&&Xt(I)),U===e&&(n.substr(z,3)===E?(U=E,z+=3):(U=e,X===0&&Xt(T)),U===e&&(n.substr(z,7)===y?(U=y,z+=7):(U=e,X===0&&Xt($)),U===e&&(n.charCodeAt(z)===42?(U=x,z++):(U=e,X===0&&Xt(ht))))),U!==e?(V(),k=eo(),k===e&&(k=null),C=Pt(U,k)):(z=C,C=e),X--,C===e&&(U=e,X===0&&Xt(se)),C}function V(){var C,U;for(X++,C=[],U=n.charAt(z),q.test(U)?z++:(U=e,X===0&&Xt(xt));U!==e;)C.push(U),U=n.charAt(z),q.test(U)?z++:(U=e,X===0&&Xt(xt));return X--,U=e,X===0&&Xt(st),C}if(le=r(),t.peg$library)return{peg$result:le,peg$currPos:z,peg$FAILED:e,peg$maxFailExpected:Gt,peg$maxFailPos:Kt};if(le!==e&&z===n.length)return le;throw le!==e&&z<n.length&&Xt(kl()),_s(Gt,Kt<n.length?n.charAt(Kt):null,Kt<n.length?Ka(Kt,Kt+1):Ka(Kt,Kt))}var Au=0xffffffffffffffffn;function cp(n,t){return(n<<t|n>>64n-t)&0xffffffffffffffffn}function o_(n,t){return n*t&Au}function b2(n){return function(){let t=BigInt(n&Au),e=BigInt(n>>64n&Au),i=o_(cp(o_(t,5n),7n),9n);return e^=t,t=(cp(t,24n)^e^e<<16n)&Au,e=cp(e,37n),n=e<<64n|t,i}}var Ru=b2(0xa187eb39cdcaed8f31c4b365b102e01en),S2=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Ru()))),w2=Array.from({length:8},()=>Ru()),T2=Array.from({length:16},()=>Ru()),hp=Ru(),qn="w",xi="b",xn="p",mp="n",Eu="b",cl="r",nr="q",bn="k",up="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",ka=class{constructor(t,e){nn(this,"color");nn(this,"from");nn(this,"to");nn(this,"piece");nn(this,"captured");nn(this,"promotion");nn(this,"flags");nn(this,"san");nn(this,"lan");nn(this,"before");nn(this,"after");let{color:i,piece:s,from:r,to:a,flags:o,captured:l,promotion:c}=e,h=En(r),u=En(a);this.color=i,this.piece=s,this.from=h,this.to=u,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=h+u,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let f in he)he[f]&o&&(this.flags+=Ur[f]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Ur.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Ur.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Ur.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Ur.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Ur.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Ur.BIG_PAWN)>-1}},Ln=-1,Ur={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var he={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},gp={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},A2={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},E2={...gp,...A2},ae={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},fp={b:[16,32,17,15],w:[-16,-32,-17,-15]},l_={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},C2=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],R2=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],I2={p:1,n:2,b:4,r:8,q:16,k:32},P2="pnbrqkPNBRQK",c_=[mp,Eu,cl,nr],L2=7,D2=6,N2=1,U2=0,Tu={[bn]:he.KSIDE_CASTLE,[nr]:he.QSIDE_CASTLE},tr={w:[{square:ae.a1,flag:he.QSIDE_CASTLE},{square:ae.h1,flag:he.KSIDE_CASTLE}],b:[{square:ae.a8,flag:he.QSIDE_CASTLE},{square:ae.h8,flag:he.KSIDE_CASTLE}]},F2={b:N2,w:D2},dp="--";function Fr(n){return n>>4}function hl(n){return n&15}function u_(n){return"0123456789".indexOf(n)!==-1}function En(n){let t=hl(n),e=Fr(n);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function ll(n){return n===qn?xi:qn}function O2(n){let t=n.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let i=parseInt(t[4],10);if(isNaN(i)||i<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=t[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<s.length;a++){let o=0,l=!1;for(let c=0;c<s[a].length;c++)if(u_(s[a][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(s[a][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[a][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,l=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:a,regex:o}of r){if(!o.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((t[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(s[0]+s[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function B2(n,t){let e=n.from,i=n.to,s=n.piece,r=0,a=0,o=0;for(let l=0,c=t.length;l<c;l++){let h=t[l].from,u=t[l].to,f=t[l].piece;s===f&&e!==h&&i===u&&(r++,Fr(e)===Fr(h)&&a++,hl(e)===hl(h)&&o++)}return r>0?a>0&&o>0?En(e):o>0?En(e).charAt(1):En(e).charAt(0):""}function er(n,t,e,i,s,r=void 0,a=he.NORMAL){let o=Fr(i);if(s===xn&&(o===L2||o===U2))for(let l=0;l<c_.length;l++){let c=c_[l];n.push({color:t,from:e,to:i,piece:s,captured:r,promotion:c,flags:a|he.PROMOTION})}else n.push({color:t,from:e,to:i,piece:s,captured:r,flags:a})}function h_(n){let t=n.charAt(0);return t>="a"&&t<="h"?n.match(/[a-h]\d.*[a-h]\d/)?void 0:xn:(t=t.toLowerCase(),t==="o"?bn:t)}function pp(n){return n.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Cu=class{constructor(t=up,{skipValidation:e=!1}={}){nn(this,"_board",new Array(128));nn(this,"_turn",qn);nn(this,"_header",{});nn(this,"_kings",{w:Ln,b:Ln});nn(this,"_epSquare",-1);nn(this,"_halfMoves",0);nn(this,"_moveNumber",0);nn(this,"_history",[]);nn(this,"_comments",{});nn(this,"_castling",{w:0,b:0});nn(this,"_hash",0n);nn(this,"_positionCount",new Map);this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:Ln,b:Ln},this._turn=qn,this._castling={w:0,b:0},this._epSquare=Ln,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...E2},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:i=!1}={}){let s=t.split(/\s+/);if(s.length>=2&&s.length<6){let o=["-","-","0","1"];t=s.concat(o.slice(-(6-s.length))).join(" ")}if(s=t.split(/\s+/),!e){let{ok:o,error:l}=O2(t);if(!o)throw new Error(l)}let r=s[0],a=0;this.clear({preserveHeaders:i});for(let o=0;o<r.length;o++){let l=r.charAt(o);if(l==="/")a+=8;else if(u_(l))a+=parseInt(l,10);else{let c=l<"a"?qn:xi;this._put({type:l.toLowerCase(),color:c},En(a)),a++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=he.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=he.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=he.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=he.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Ln:ae[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,i="";for(let a=ae.a8;a<=ae.h1;a++){if(this._board[a]){e>0&&(i+=e,e=0);let{color:o,type:l}=this._board[a];i+=o===qn?l.toUpperCase():l.toLowerCase()}else e++;a+1&136&&(e>0&&(i+=e),a!==ae.h1&&(i+="/"),e=0,a+=8)}let s="";this._castling[qn]&he.KSIDE_CASTLE&&(s+="K"),this._castling[qn]&he.QSIDE_CASTLE&&(s+="Q"),this._castling[xi]&he.KSIDE_CASTLE&&(s+="k"),this._castling[xi]&he.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==Ln)if(t)r=En(this._epSquare);else{let a=this._epSquare+(this._turn===qn?16:-16),o=[a+1,a-1];for(let l of o){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===xn){this._makeMove({color:c,from:l,to:this._epSquare,piece:xn,captured:xn,flags:he.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){r=En(this._epSquare);break}}}}return[i,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:i}=this._board[t],s={w:0,b:1}[e],r={p:0,n:1,b:2,r:3,q:4,k:5}[i];return S2[s][r][t]}_epKey(){return this._epSquare===Ln?0n:w2[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return T2[t]}_computeHash(){let t=0n;for(let e=ae.a8;e<=ae.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=hp),t}_updateSetup(t){this._history.length>0||(t!==up?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(up)}get(t){return this._board[ae[t]]}findPiece(t){let e=[];for(let i=ae.a8;i<=ae.h1;i++){if(i&136){i+=7;continue}!this._board[i]||this._board[i]?.color!==t.color||this._board[i].color===t.color&&this._board[i].type===t.type&&e.push(En(i))}return e}put({type:t,color:e},i){return this._put({type:t,color:e},i)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},i){if(P2.indexOf(t.toLowerCase())===-1||!(i in ae))return!1;let s=ae[i];if(t==bn&&!(this._kings[e]==Ln||this._kings[e]==s))return!1;let r=this._board[s];return r&&r.type===bn&&(this._kings[r.color]=Ln),this._set(s,{type:t,color:e}),t===bn&&(this._kings[e]=s),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(ae[t]),e&&e.type===bn&&(this._kings[e.color]=Ln),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[ae.e1]?.type===bn&&this._board[ae.e1]?.color===qn,e=this._board[ae.e8]?.type===bn&&this._board[ae.e8]?.color===xi;(!t||this._board[ae.a1]?.type!==cl||this._board[ae.a1]?.color!==qn)&&(this._castling.w&=-65),(!t||this._board[ae.h1]?.type!==cl||this._board[ae.h1]?.color!==qn)&&(this._castling.w&=-33),(!e||this._board[ae.a8]?.type!==cl||this._board[ae.a8]?.color!==xi)&&(this._castling.b&=-65),(!e||this._board[ae.h8]?.type!==cl||this._board[ae.h8]?.color!==xi)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Ln)return;let t=this._epSquare+(this._turn===qn?-16:16),e=this._epSquare+(this._turn===qn?16:-16),i=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==ll(this._turn)||this._board[e]?.type!==xn){this._hash^=this._epKey(),this._epSquare=Ln;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===xn;i.some(s)||(this._hash^=this._epKey(),this._epSquare=Ln)}_attacked(t,e,i){let s=[];for(let r=ae.a8;r<=ae.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==t)continue;let a=this._board[r],o=r-e;if(o===0)continue;let l=o+119;if(C2[l]&I2[a.type]){if(a.type===xn){if(o>0&&a.color===qn||o<=0&&a.color===xi)if(i)s.push(En(r));else return!0;continue}if(a.type==="n"||a.type==="k")if(i){s.push(En(r));continue}else return!0;let c=R2[l],h=r+c,u=!1;for(;h!==e;){if(this._board[h]!=null){u=!0;break}h+=c}if(!u)if(i){s.push(En(r));continue}else return!0}}return i?s:!1}attackers(t,e){return e?this._attacked(e,ae[t],!0):this._attacked(this._turn,ae[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(ll(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,ae[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],i=0,s=0;for(let r=ae.a8;r<=ae.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let a=this._board[r];a&&(t[a.type]=a.type in t?t[a.type]+1:1,a.type===Eu&&e.push(s),i++)}if(i===2)return!0;if(i===3&&(t[Eu]===1||t[mp]===1))return!0;if(i===t[Eu]+2){let r=0,a=e.length;for(let o=0;o<a;o++)r+=e[o];if(r===0||r===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:i=void 0}={}){let s=this._moves({square:e,piece:i});return t?s.map(r=>new ka(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:t=!0,piece:e=void 0,square:i=void 0}={}){let s=i?i.toLowerCase():void 0,r=e?.toLowerCase(),a=[],o=this._turn,l=ll(o),c=ae.a8,h=ae.h1,u=!1;if(s)if(s in ae)c=h=ae[s],u=!0;else return[];for(let d=c;d<=h;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===l)continue;let{type:m}=this._board[d],g;if(m===xn){if(r&&r!==m)continue;g=d+fp[o][0],this._board[g]||(er(a,o,d,g,xn),g=d+fp[o][1],F2[o]===Fr(d)&&!this._board[g]&&er(a,o,d,g,xn,void 0,he.BIG_PAWN));for(let p=2;p<4;p++)g=d+fp[o][p],!(g&136)&&(this._board[g]?.color===l?er(a,o,d,g,xn,this._board[g].type,he.CAPTURE):g===this._epSquare&&er(a,o,d,g,xn,xn,he.EP_CAPTURE))}else{if(r&&r!==m)continue;for(let p=0,_=l_[m].length;p<_;p++){let v=l_[m][p];for(g=d;g+=v,!(g&136);){if(!this._board[g])er(a,o,d,g,m);else{if(this._board[g].color===o)break;er(a,o,d,g,m,this._board[g].type,he.CAPTURE);break}if(m===mp||m===bn)break}}}}if((r===void 0||r===bn)&&(!u||h===this._kings[o])){if(this._castling[o]&he.KSIDE_CASTLE){let d=this._kings[o],m=d+2;!this._board[d+1]&&!this._board[m]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,d+1)&&!this._attacked(l,m)&&er(a,o,this._kings[o],m,bn,void 0,he.KSIDE_CASTLE)}if(this._castling[o]&he.QSIDE_CASTLE){let d=this._kings[o],m=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,d-1)&&!this._attacked(l,m)&&er(a,o,this._kings[o],m,bn,void 0,he.QSIDE_CASTLE)}}if(!t||this._kings[o]===-1)return a;let f=[];for(let d=0,m=a.length;d<m;d++)this._makeMove(a[d]),this._isKingAttacked(o)||f.push(a[d]),this._undoMove();return f}move(t,{strict:e=!1}={}){let i=null;if(typeof t=="string")i=this._moveFromSan(t,e);else if(t===null)i=this._moveFromSan(dp,e);else if(typeof t=="object"){let r=this._moves();for(let a=0,o=r.length;a<o;a++)if(t.from===En(r[a].from)&&t.to===En(r[a].to)&&(!("promotion"in r[a])||t.promotion===r[a].promotion)){i=r[a];break}}if(!i)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&i.flags&he.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new ka(this,i);return this._makeMove(i),this._incPositionCount(),s}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,i=ll(e);if(this._push(t),t.flags&he.NULL_MOVE){e===xi&&this._moveNumber++,this._halfMoves++,this._turn=i,this._epSquare=Ln;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&he.EP_CAPTURE&&(this._turn===xi?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===bn){if(this._kings[e]=t.to,t.flags&he.KSIDE_CASTLE){let s=t.to-1,r=t.to+1;this._movePiece(r,s)}else if(t.flags&he.QSIDE_CASTLE){let s=t.to+1,r=t.to-2;this._movePiece(r,s)}this._castling[e]=0}if(this._castling[e]){for(let s=0,r=tr[e].length;s<r;s++)if(t.from===tr[e][s].square&&this._castling[e]&tr[e][s].flag){this._castling[e]^=tr[e][s].flag;break}}if(this._castling[i]){for(let s=0,r=tr[i].length;s<r;s++)if(t.to===tr[i][s].square&&this._castling[i]&tr[i][s].flag){this._castling[i]^=tr[i][s].flag;break}}if(this._hash^=this._castlingKey(),t.flags&he.BIG_PAWN){let s;e===xi?s=t.to-16:s=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===xn&&this._board[t.to-1]?.color===i||!(t.to+1&136)&&this._board[t.to+1]?.type===xn&&this._board[t.to+1]?.color===i?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Ln}else this._epSquare=Ln;t.piece===xn?this._halfMoves=0:t.flags&(he.CAPTURE|he.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===xi&&this._moveNumber++,this._turn=i,this._hash^=hp}undo(){let t=this._hash,e=this._undoMove();if(e){let i=new ka(this,e);return this._decPositionCount(t),i}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=hp;let i=this._turn,s=ll(i);if(e.flags&he.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:i})),e.captured)if(e.flags&he.EP_CAPTURE){let r;i===xi?r=e.to-16:r=e.to+16,this._set(r,{type:xn,color:s})}else this._set(e.to,{type:e.captured,color:s});if(e.flags&(he.KSIDE_CASTLE|he.QSIDE_CASTLE)){let r,a;e.flags&he.KSIDE_CASTLE?(r=e.to+1,a=e.to-1):(r=e.to-2,a=e.to+1),this._movePiece(a,r)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let i=[],s=!1;for(let f in this._header)this._header[f]&&i.push(`[${f} "${this._header[f]}"]`+t),s=!0;s&&this._history.length&&i.push(t);let r=f=>{let d=this._comments[this.fen()];if(typeof d<"u"){let m=f.length>0?" ":"";f=`${f}${m}{${d}}`}return f},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],l="";for(a.length===0&&o.push(r(""));a.length>0;){l=r(l);let f=a.pop();if(!f)break;if(!this._history.length&&f.color==="b"){let d=`${this._moveNumber}. ...`;l=l?`${l} ${d}`:d}else f.color==="w"&&(l.length&&o.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(f,this._moves({legal:!0})),this._makeMove(f)}if(l.length&&o.push(r(l)),o.push(this._header.Result||"*"),e===0)return i.join("")+o.join(" ");let c=function(){return i.length>0&&i[i.length-1]===" "?(i.pop(),!0):!1},h=function(f,d){for(let m of d.split(" "))if(m){if(f+m.length>e){for(;c();)f--;i.push(t),f=0}i.push(m),f+=m.length,i.push(" "),f++}return c()&&f--,f},u=0;for(let f=0;f<o.length;f++){if(u+o[f].length>e&&o[f].includes("{")){u=h(u,o[f]);continue}u+o[f].length>e&&f!==0?(i[i.length-1]===" "&&i.pop(),i.push(t),u=0):f!==0&&(i.push(" "),u++),i.push(o[f]),u+=o[f].length}return i.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??gp[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=gp[t]||null,!0):!1}getHeaders(){let t={};for(let[e,i]of Object.entries(this._header))i!==null&&(t[e]=i);return t}loadPgn(t,{strict:e=!1,newlineChar:i=`\r?
`}={}){i!==`\r?
`&&(t=t.replace(new RegExp(i,"g"),`
`));let s=M2(t);this.reset();let r=s.headers,a="";for(let c in r)c.toLowerCase()==="fen"&&(a=r[c]),this.header(c,r[c]);if(!e)a&&this.load(a,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let o=s.root;for(;o;){if(o.move){let c=this._moveFromSan(o.move,e);if(c==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(c),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(t,e){let i="";if(t.flags&he.KSIDE_CASTLE)i="O-O";else if(t.flags&he.QSIDE_CASTLE)i="O-O-O";else{if(t.flags&he.NULL_MOVE)return dp;if(t.piece!==xn){let s=B2(t,e);i+=t.piece.toUpperCase()+s}t.flags&(he.CAPTURE|he.EP_CAPTURE)&&(t.piece===xn&&(i+=En(t.from)[0]),i+="x"),i+=En(t.to),t.promotion&&(i+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?i+="#":i+="+"),this._undoMove(),i}_moveFromSan(t,e=!1){let i=pp(t);if(e||(i==="0-0"?i="O-O":i==="0-0-0"&&(i="O-O-O")),i==dp)return{color:this._turn,from:0,to:0,piece:"k",flags:he.NULL_MOVE};let s=h_(i),r=this._moves({legal:!0,piece:s});for(let f=0,d=r.length;f<d;f++)if(i===pp(this._moveToSan(r[f],r)))return r[f];if(e)return null;let a,o,l,c,h,u=!1;if(o=i.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(u=!0)):(o=i.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(u=!0))),s=h_(i),r=this._moves({legal:!0,piece:a||s}),!c)return null;for(let f=0,d=r.length;f<d;f++)if(l){if((!a||a.toLowerCase()==r[f].piece)&&ae[l]==r[f].from&&ae[c]==r[f].to&&(!h||h.toLowerCase()==r[f].promotion))return r[f];if(u){let m=En(r[f].from);if((!a||a.toLowerCase()==r[f].piece)&&ae[c]==r[f].to&&(l==m[0]||l==m[1])&&(!h||h.toLowerCase()==r[f].promotion))return r[f]}}else if(i===pp(this._moveToSan(r[f],r)).replace("x",""))return r[f];return null}ascii(){let t=`   +------------------------+
`;for(let e=ae.a8;e<=ae.h1;e++){if(hl(e)===0&&(t+=" "+"87654321"[Fr(e)]+" |"),this._board[e]){let i=this._board[e].type,r=this._board[e].color===qn?i.toUpperCase():i.toLowerCase();t+=" "+r+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),i=0,s=this._turn;for(let r=0,a=e.length;r<a;r++)this._makeMove(e[r]),this._isKingAttacked(s)||(t-1>0?i+=this.perft(t-1):i++),this._undoMove();return i}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let i=ae.a8;i<=ae.h1;i++)this._board[i]==null?e.push(null):e.push({square:En(i),type:this._board[i].type,color:this._board[i].color}),i+1&136&&(t.push(e),e=[],i+=8);return t}squareColor(t){if(t in ae){let e=ae[t];return(Fr(e)+hl(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],i=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let s=e.pop();if(!s)break;t?i.push(new ka(this,s)):i.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return i}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},i=s=>{s in this._comments&&(e[s]=this._comments[s])};for(;this._history.length>0;)t.push(this._undoMove());for(i(this.fen());;){let s=t.pop();if(!s)break;this._makeMove(s),i(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let s of[bn,nr])e[s]!==void 0&&(e[s]?this._castling[t]|=Tu[s]:this._castling[t]&=~Tu[s]);this._updateCastlingRights();let i=this.getCastlingRights(t);return(e[bn]===void 0||e[bn]===i[bn])&&(e[nr]===void 0||e[nr]===i[nr])}getCastlingRights(t){return{[bn]:(this._castling[t]&Tu[bn])!==0,[nr]:(this._castling[t]&Tu[nr])!==0}}moveNumber(){return this._moveNumber}};var d_="abcdefgh",fl=n=>d_[n%8]+(8-(n>>3)),Ga=n=>d_.indexOf(n[0])+8*(8-+n[1]),ul={p:1,n:3,b:3.1,r:5,q:9,k:0},k2={p:'<circle cx="22.5" cy="14" r="6"/><path d="M14 37h17c0-8-5-9-5.5-17h-6C19 28 14 29 14 37z"/>',r:'<path d="M12 37h21v-4h-2.5V19H34V9h-5v4h-4V9h-5v4h-4V9h-5v10h3.5v14H12z"/>',n:'<path d="M13 37h20c1.5-12-1-22-10-27l-1-4-4 4c-5 4-8 9-9 14l3 4 5-3 4-1c-2 5-8 7-8 13z"/><circle cx="18" cy="16" r="1.8" class="e"/>',b:'<circle cx="22.5" cy="7.5" r="3"/><path d="M22.5 10.5c-8 6-10 13-4.5 20h9c5.5-7 3.5-14-4.5-20zM12.5 37h20l-3-5.5h-14z"/><path d="M22.5 17v7M19 20.5h7" class="l"/>',q:'<path d="M11 37h23l4-22-7.5 8L27 10l-4.5 12L18 10l-3.5 13L7 15z"/><circle cx="7" cy="13" r="2.5"/><circle cx="18" cy="8.5" r="2.5"/><circle cx="27" cy="8.5" r="2.5"/><circle cx="38" cy="13" r="2.5"/>',k:'<path d="M13 37h19l5-14c-4-6.5-11-4-14.5 1C19 19 12 16.5 8 23z"/><path d="M22.5 6v13M17.5 11h10" class="c"/>'},z2=(n,t)=>`<svg viewBox="2 2 41 38" class="pc ${t?"w":"b"}" aria-hidden="true">${k2[n]}</svg>`,G2={p:"רגלי",n:"פרש",b:"רץ",r:"צריח",q:"מלכה",k:"מלך"},fs={};function _p(n){let t=[];for(let i=0;i<700;i++){let s=n.mv(i),r=Object.keys(s);if(!r.length)break;t.push(s[r[0]])}let e=n.seed+"."+n.g;for((fs.key!==e||fs.n>t.length)&&(fs={key:e,n:0,ch:new Cu,last:null});fs.n<t.length;fs.n++){let i=t[fs.n];try{fs.last=fs.ch.move({from:fl(i&63),to:fl(i>>6&63),promotion:"q"})}catch{}}return{ch:fs.ch,n:t.length,last:fs.last}}var dl=n=>n.g%2,f_=(n,t)=>t.turn()==="w"?dl(n):1-dl(n),p_=n=>{let t=0;for(let e of n.board())for(let i of e)i&&(t+=(i.color==="w"?1:-1)*ul[i.type]);return t},xp=n=>{let{ch:t}=_p(n);return p_(t)>0?dl(n):1-dl(n)},m_={name:"שחמט",icon:"♟️",how:"לוחצים על כלי ואז על המקום שלו.",view(n,t){let{ch:e,n:i,last:s}=_p(n),r=f_(n,e),a=dl(n)===n.me,o=e.isCheckmate(),l=!o&&e.isGameOver(),c=o||l,h=!c&&r===n.me,u=a?"w":"b";t.n!==i&&(t.n=i,t.sel=null);let f=t.sel!=null&&h?e.moves({square:fl(t.sel),verbose:!0}).map(_=>Ga(_.to)):[],d=e.board(),m=e.isCheck(),g=[];for(let _=0;_<64;_++){let v=a?_:63-_,w=d[v>>3][v%8],E=[((v>>3)+v%8)%2===0?"l":"d",s&&(Ga(s.from)===v||Ga(s.to)===v)?"lm":"",t.sel===v?"sl":"",f.includes(v)?w?"cp":"mv":"",m&&w&&w.type==="k"&&w.color===e.turn()?"ck":""].join(" ");g.push(`<button class="${E}" data-q="${v}" aria-label="${fl(v)}${w?" "+G2[w.type]+(w.color==="w"?" לבן":" שחור"):""}">${w?z2(w.type,w.color==="w"):""}</button>`)}let p=p_(e)*(a?1:-1);return{key:i,turn:c?null:r,over:o?1-r:l?-1:void 0,msg:h?(m?"שח! צריך להציל את המלך":"התור שלך")+(a?" (לבן)":" (שחור)"):`התור של ${n.names[r]}${m?" · שח!":""}`,html:`<div class="chs" dir="ltr">${g.join("")}</div>${Math.abs(p)>=1?`<p class="sm ct">${p>0?`יתרון שלך: ${Math.round(p)}+`:`יתרון ל${n.names[1-n.me]}: ${Math.round(-p)}+`}</p>`:""}`,bind(_){h&&_.querySelectorAll("[data-q]").forEach(v=>v.onclick=()=>{let w=+v.dataset.q,b=e.get(fl(w));if(t.sel!=null&&f.includes(w)){let E=t.sel|w<<6;t.sel=null,n.send(i,E);return}t.sel=b&&b.color===u&&t.sel!==w?w:null,n.draw()})}}},bot(n,t){let{ch:e,n:i}=_p(n);if(e.isGameOver()||f_(n,e)!==t)return null;let s=e.turn(),r=null,a=-1e9;for(let o of e.moves({verbose:!0})){let l=Math.random()*(Math.random()<.18?6:1.3)+(o.captured?ul[o.captured]:0)+(o.promotion?8:0),c=Ga(o.to);if(l+=(3.5-Math.abs(c%8-3.5))*.06+((o.piece==="n"||o.piece==="b")&&i<20?.25:0)-(o.piece==="k"&&i<30&&!o.san.startsWith("O")?.6:0)-(o.piece==="q"&&i<8?.5:0)+(o.san.startsWith("O")?.8:0),e.move(o),e.isCheckmate())l+=900;else if(e.isDraw())l-=2;else{e.isCheck()&&(l+=.3);let h=0;for(let u of e.moves({verbose:!0}))if(u.captured){let f=ul[u.captured];ul[u.piece]>f&&e.isAttacked(u.to,s)&&(f-=ul[u.piece]*.8),h=Math.max(h,f)}l-=h*.92}e.undo(),l>a&&(a=l,r=o)}return r?[i,Ga(r.from)|Ga(r.to)<<6,900]:null}};var Iu=["✊","✋","✌️"],g_=["אבן","נייר","מספריים"];function Or(n,t,e,i=1900){let s=0;for(;e(s).every(a=>n.mv(s)[a]!=null)&&(s++,!(s>90)););t.seen??(t.seen=0);let r=s>t.seen;return r&&!t.tm&&(t.tm=setTimeout(()=>{t.tm=null,t.seen++,n.draw()},i)),{r:t.seen,rev:r}}var Va=()=>[0,1],vp=(n,t)=>{let e=[22,37,52,67],i=[38,44,40,30],s=t?"#9a6bff":"#ffc78f",r=t?"#c9adff":"#ffe3c4",a=t?"#6d3fd6":"#e59a58",o=l=>l<Math.min(n,4);return`<svg viewBox="2 0 106 100" class="fg" aria-hidden="true"><g stroke="${a}" stroke-width="3" stroke-linejoin="round">${n>4?`<rect x="76" y="46" width="14" height="32" rx="7" fill="${s}" transform="rotate(38 83 74)"/>`:""}${e.map((l,c)=>o(c)?`<rect x="${l-7}" y="${52-i[c]}" width="14" height="${i[c]+12}" rx="7" fill="${s}"/>`:`<rect x="${l-7}" y="44" width="14" height="16" rx="7" fill="${s}"/>`).join("")}<rect x="14" y="50" width="62" height="44" rx="18" fill="${s}"/></g>${t?e.map((l,c)=>`<rect x="${l-4}" y="${56-i[c]}" width="8" height="9" rx="4" fill="${r}"/>`).join(""):`<path d="M26 66q18 10 38-2M30 80q14 5 24-2" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/>`}</svg>`},Ha=(n,t,e,i=3)=>{let s=[0,0],r=null;for(let a=0;a<t&&r===null;a++){let o=e(n.mv(a),a);o>=0&&(s[o]++,s[o]>=i&&(r=o))}return{s,end:r}},Ls=(n,t,e)=>`<div class="vs"><div class="hand me">${t}</div><div class="hand ot">${e}</div></div>`,Wa=(n,t)=>{let e=0;for(;n.mv(e)[t]!=null;)e++;if(e>0){for(let i=0;i<n.n;i++)if(n.mv(e-1)[i]==null&&!n.left[i])return null}return e},yp=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],V2=["🍊","🚀","🐶","🌈","🍕","⚽","🦄","🎸","🍉","⭐"],__=n=>{let t=$i(n),e=s=>{for(let r=s.length-1;r>0;r--){let a=Math.floor(t()*(r+1));[s[r],s[a]]=[s[a],s[r]]}return s},i=e(V2.slice()).slice(0,6);return e([...i,...i])},ds=n=>{let t=[];for(let e=0;e<200;e++){let i=n.mv(e),s=Object.keys(i);if(!s.length)break;t.push([+s[0],i[s[0]]])}return t};function Mp(n){for(let t=0;t<6;t++)for(let e=0;e<7;e++){let i=n[t*7+e];if(i!=null)for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=[];for(let o=0;o<4;o++){let l=e+s*o,c=t+r*o;if(l<0||l>6||c<0||c>5||n[c*7+l]!==i)break;a.push(c*7+l)}if(a.length===4)return{p:i,q:a}}}return null}var Xn={rps:{name:"אבן נייר ומספריים",icon:"✌️",how:"בוחרים יחד. ראשון ל־3 מנצח.",view(n,t){let{r:e,rev:i}=Or(n,t,Va),s=1-n.me,r=c=>c[0]===c[1]?-1:(c[0]-c[1]+3)%3===1?0:1,{s:a,end:o}=Ha(n,e+(i?1:0),r);if(i){let c=n.mv(e),h=r(c);return{score:a,html:Ls(n,Iu[c[n.me]],Iu[c[s]]),msg:h<0?"תיקו, עוד פעם!":h===n.me?`${g_[c[n.me]]} מנצח! נקודה לך`:`נקודה ל${n.names[s]}`,pop:h===n.me}}if(o!==null)return{score:a,over:o,html:""};let l=n.mv(e)[n.me];return{score:a,key:e,msg:l==null?"מה בוחרים?":`מחכים ל${n.names[s]}…`,html:l==null?`<div class="row3">${Iu.map((c,h)=>`<button class="tok" data-v="${h}"><b>${c}</b><span>${g_[h]}</span></button>`).join("")}</div>`:Ls(n,Iu[l],'<i class="dots"></i>')}},bot:(n,t)=>{let e=Wa(n,t);return e==null?null:[e,Math.random()*3|0]}},ttt:{name:"איקס עיגול",icon:"❌",how:"שלושה ברצף מנצחים.",view(n){let t=Array(9).fill(null),e=ds(n);e.forEach(([a,o])=>t[o]??(t[o]=a));let i=(n.g+e.length)%2,s=yp.find(a=>t[a[0]]!=null&&a.every(o=>t[o]===t[a[0]])),r=t.every(a=>a!=null);return{key:e.length,turn:s||r?null:i,over:s?t[s[0]]:r?-1:void 0,msg:i===n.me?"התור שלך":`התור של ${n.names[i]}`,html:`<div class="ttt">${t.map((a,o)=>`<button ${a==null&&i===n.me&&!s?`data-v="${o}"`:"disabled"} class="${s&&s.includes(o)?"win":""}">${a==null?"":a===0?'<i class="x"></i>':'<i class="o"></i>'}</button>`).join("")}</div>`}},bot(n,t){let e=ds(n),i=Array(9).fill(null);if(e.forEach(([r,a])=>i[a]=r),(n.g+e.length)%2!==t)return null;let s=i.map((r,a)=>r==null?a:-1).filter(r=>r>=0);if(!s.length||yp.some(r=>i[r[0]]!=null&&r.every(a=>i[a]===i[r[0]])))return null;for(let r of[t,1-t])if(Math.random()<.75)for(let a of s){i[a]=r;let o=yp.some(l=>l.every(c=>i[c]===r));if(i[a]=null,o)return[e.length,a]}return[e.length,s[Math.random()*s.length|0]]}},mem:{name:"זיכרון",icon:"🃏",how:"מצאתם זוג? עוד תור!",view(n,t){let e=__(n.seed),i=ds(n),s=Array(12).fill(null),r=n.g%2,a=[],o=[0,0],l=null;for(let[,h]of i)a.push(h),l=null,a.length===2&&(e[a[0]]===e[a[1]]&&a[0]!==a[1]?(s[a[0]]=s[a[1]]=r,o[r]++):(l=a,r=1-r),a=[]);l&&t.hid!==i.length?(t.w!==i.length&&(t.w=i.length,setTimeout(()=>{t.hid=i.length,n.draw()},1300)),a=l):l=null;let c=o[0]+o[1]===6;return{score:o,key:i.length,turn:c?null:r,over:c?o[0]===o[1]?-1:o[0]>o[1]?0:1:void 0,msg:r===n.me?"התור שלך, הופכים שני קלפים":`התור של ${n.names[r]}`,html:`<div class="mem">${e.map((h,u)=>{let f=s[u]!=null||a.includes(u);return`<button class="${f?"up":""} ${s[u]!=null?"got"+(s[u]===n.me?" mine":""):""}" ${!f&&!l&&r===n.me?`data-v="${u}"`:"disabled"}><span>${f?h:""}</span></button>`}).join("")}</div>`}},bot(n,t,e){let i=__(n.seed),s=ds(n),r=new Set,a=n.g%2,o=[];for(let[,c]of s)o.push(c),o.length===2&&(i[o[0]]===i[o[1]]?(r.add(o[0]),r.add(o[1])):a=1-a,o=[]);if(a!==t||r.size===12)return null;let l=i.map((c,h)=>h).filter(c=>!r.has(c)&&!o.includes(c));if(o.length&&Math.random()<.35){let c=l.find(h=>i[h]===i[o[0]]);if(c!=null)return[s.length,c]}return[s.length,l[Math.random()*l.length|0]]}},fast:{name:"מי יותר זריז",icon:"⚡",how:"לוחצים ברגע שהכוכב מופיע.",view(n,t){let{r:e,rev:i}=Or(n,t,Va,2100),s=1-n.me,r=h=>h[0]===h[1]?-1:h[0]<h[1]?0:1,{s:a,end:o}=Ha(n,e+(i?1:0),r),l=h=>h>=5e3?"🙈":(h/1e3).toFixed(2);if(i){let h=n.mv(e),u=r(h);return{score:a,html:Ls(n,`<em>${l(h[n.me])}</em>`,`<em>${l(h[s])}</em>`),msg:u<0?"תיקו!":u===n.me?"הכי זריז! נקודה לך":`נקודה ל${n.names[s]}`,pop:u===n.me}}if(o!==null)return{score:a,over:o,html:""};let c=n.mv(e)[n.me];if(c!=null)return{score:a,msg:c>=5e3?"מוקדם מדי! ננסה בסיבוב הבא":`מחכים ל${n.names[s]}…`,html:Ls(n,`<em>${l(c)}</em>`,'<i class="dots"></i>')};if(t.r!==e){t.r=e,t.on=0,clearTimeout(t.a),clearTimeout(t.z);let h=1600+$i(n.seed+e*77)()*3200;t.a=setTimeout(()=>{t.on=performance.now(),n.draw(),t.z=setTimeout(()=>{n.mv(e)[n.me]==null&&n.send(e,4999)},4e3)},h)}return{score:a,msg:t.on?"עכשיו!":"מחכים לכוכב…",html:`<button class="fast ${t.on?"on":""}" data-fast>${t.on?"⭐":"✋"}</button>`,fast:()=>n.send(e,t.on?Math.min(Math.round(performance.now()-t.on),4998):5e3)}},bot:(n,t)=>{let e=Wa(n,t);return e==null?null:[e,380+Math.random()*520|0,3200]}},four:{name:"ארבע בשורה",icon:"🔵",how:"ארבעה ברצף מנצחים.",view(n){let t=Array(42).fill(null),e=ds(n),i=null;for(let[o,l]of e)for(let c=5;c>=0;c--)if(t[c*7+l]==null){t[c*7+l]=o,i=c*7+l;break}let s=(n.g+e.length)%2,r=Mp(t),a=e.length>=42;return{key:e.length,turn:r||a?null:s,over:r?r.p:a?-1:void 0,msg:s===n.me?"התור שלך, בוחרים טור":`התור של ${n.names[s]}`,html:`<div class="c4">${t.map((o,l)=>`<button ${!r&&s===n.me&&t[l%7]==null?`data-v="${l%7}"`:"disabled"} class="${o==null?"":o===0?"a":"b"} ${l===i?"new":""} ${r&&r.q.includes(l)?"win":""}"></button>`).join("")}</div>`}},bot(n,t){let e=ds(n);if((n.g+e.length)%2!==t||e.length>=42)return null;let i=Array(42).fill(null),s=(a,o)=>{for(let l=5;l>=0;l--)if(i[l*7+a]==null)return i[l*7+a]=o,l*7+a;return-1};if(e.forEach(([a,o])=>s(o,a)),Mp(i))return null;let r=[0,1,2,3,4,5,6].filter(a=>i[a]==null);for(let a of[t,1-t])for(let o of r){let l=s(o,a),c=Mp(i);if(i[l]=null,c&&Math.random()<.85)return[e.length,o]}return r.sort((a,o)=>Math.abs(a-3)-Math.abs(o-3)+(Math.random()-.5)*4),[e.length,r[0]]}},pair:{name:"זוג או פרט",icon:"🖐️",how:"מראים אצבעות וסופרים יחד.",view(n,t){let{r:e,rev:i}=Or(n,t,Va,2600),s=1-n.me,r=n.g%2,a=d=>(d[0]+d[1])%2===0?r:1-r,{s:o,end:l}=Ha(n,e+(i?1:0),a),c=[0,1,2,3,4,5].map(d=>vp(d)),h=n.me===r?"זוג":"פרט",u=d=>`${c[d]}<u>${d}</u>`;if(i){let d=n.mv(e),m=a(d),g=d[0]+d[1];return{score:o,html:Ls(n,u(d[n.me]),u(d[s])),msg:`${d[n.me]} ועוד ${d[s]} הם ${g}, ${g%2?"פרט":"זוג"}! ${m===n.me?"נקודה לך":`נקודה ל${n.names[s]}`}`,pop:m===n.me}}if(l!==null)return{score:o,over:l,html:""};let f=n.mv(e)[n.me];return{score:o,key:e,msg:f==null?`יש לך ${h}. כמה אצבעות?`:`מחכים ל${n.names[s]}…`,html:f==null?`<div class="row5">${[1,2,3,4,5].map(d=>`<button class="tok" data-v="${d}"><b>${c[d]}</b><span>${d}</span></button>`).join("")}</div>`:Ls(n,u(f),'<i class="dots"></i>')}},bot:(n,t)=>{let e=Wa(n,t);return e==null?null:[e,1+Math.random()*5|0]}},odd:{name:"יוצא 1",icon:"✋",group:1,how:"כף או גב? מי שלבד – יוצא.",calc(n,t){let e=[...Array(n.n).keys()],i=[];for(let s=0;s<t;s++){let r=n.mv(s),a=e.filter(h=>r[h]!=null||!n.left[h]),o=a.filter(h=>r[h]===0),l=a.filter(h=>r[h]===1),c=null;if(e=a,e.length>2&&(o.length===1?c=o[0]:l.length===1&&(c=l[0])),c!=null&&(e=e.filter(h=>h!==c)),i.push({out:c,pl:a,m:r}),e.length<=2)break}return{al:e,log:i}},view(n,t){let e=u=>{let{al:f}=this.calc(n,u);return f.length<=2?[-1]:f.filter(d=>n.mv(u)[d]!=null||!n.left[d])},{r:i,rev:s}=Or(n,t,e,2500),r=[vp(5),vp(5,1)],a=["כף","גב"],o=this.calc(n,i),l=(u,f,d)=>`<div class="crew">${u.map(m=>`<div class="${m===d?"out":""} ${m===n.me?"self":""}"><img src="${n.faces[m]}" alt=""><b>${f&&f[m]!=null?r[f[m]]:f?"":'<i class="dots"></i>'}</b><span>${n.names[m]}</span></div>`).join("")}</div>`;if(s){let u=this.calc(n,i+1).log.at(-1);return{html:l(u.pl,u.m,u.out),msg:u.out==null?"אף אחד לא לבד, עוד פעם!":u.out===n.me?`מ־${u.pl.length} יצא 1, וזה הפעם התור שלך לצאת`:`מ־${u.pl.length} יוצא 1: ${n.names[u.out]} בחוץ!`}}if(o.al.length<=2)return{over:o.al,html:l(o.al,{})};let c=n.mv(i)[n.me],h=o.al.includes(n.me);return{key:i,msg:h?c==null?`מ־${o.al.length} יוצא 1! כף או גב?`:"מחכים לכולם…":`עכשיו מ־${o.al.length} יוצא 1. מי ייצא?`,html:h&&c==null?`<div class="row2">${r.map((u,f)=>`<button class="tok" data-v="${f}"><b>${u}</b><span>${a[f]}</span></button>`).join("")}</div>`:l(o.al,null)}},bot(n,t){let e=0;for(;n.mv(e)[t]!=null;)e++;let{al:i}=this.calc(n,e);return i.length<=2||!i.includes(t)||e>0&&this.calc(n,e-1).al.some(r=>n.mv(e-1)[r]==null&&!n.left[r])?null:[e,Math.random()*2|0,e?3200:900]}}},x_=[["🐶","🐻"],["🍎","🍅"],["⭐","🌟"],["🍊","🍑"],["🚗","🚕"],["🐱","🦊"],["🌷","🌹"],["😀","😁"],["🐸","🐢"],["🎈","🍓"],["🐰","🐭"],["🌝","🌞"]],bp=n=>n>=1e4?"✗":(n/1e3).toFixed(1),v_=n=>n[0]>=1e4&&n[1]>=1e4||n[0]===n[1]?-1:n[0]<n[1]?0:1;function y_(n,t,e,i,s){let{r,rev:a}=Or(n,t,Va,2600),o=1-n.me,{s:l,end:c}=Ha(n,r+(a?1:0),v_,e);if(!a&&c!==null)return{score:l,over:c,html:""};let h=i(r);if(a){let f=n.mv(r),d=v_(f);return{score:l,html:Ls(n,`<em>${bp(f[n.me])}</em>`,`<em>${bp(f[o])}</em>`),msg:`${h.sol} ${d<0?"אין נקודה הפעם":d===n.me?"נקודה לך!":`נקודה ל${n.names[o]}`}`,pop:d===n.me}}let u=n.mv(r)[n.me];return u!=null?{score:l,msg:u>=1e4?`לא בדיוק. ${h.sol}`:`נכון! מחכים ל${n.names[o]}…`,html:Ls(n,`<em>${bp(u)}</em>`,'<i class="dots"></i>')}:(t.q!==r&&(t.q=r,t.t=performance.now(),clearTimeout(t.z),t.z=setTimeout(()=>{n.mv(r)[n.me]==null&&n.send(r,10099)},25e3)),{score:l,key:r,msg:h.msg,html:h.html,val:f=>f===h.ok?Math.min(Math.round(performance.now()-t.t),9999):1e4+f})}var H2=(n,t)=>{let e=$i(n.seed+t*313+7),i=(f,d)=>f+Math.floor(e()*(d-f+1)),s,r,a,o,l="";if(n.kid)o=i(2,7),l=`<div class="cnte">${["🍊","🍋","🐥","🌸","🍓"][i(0,4)].repeat(o)}</div>`,a="כמה יש פה?";else{let f=i(0,2);f===0?(s=i(3,9),r=i(3,9),o=s*r,a=`${s} × ${r}`):f===1?(s=i(12,58),r=i(7,39),o=s+r,a=`${s} + ${r}`):(s=i(31,90),r=i(6,29),o=s-r,a=`${s} − ${r}`)}let c=new Set([o]),h=0;for(;c.size<(n.kid?3:4)&&h++<60;){let f=o+(n.kid?i(-2,2):[1,-1,2,-2,10,-10,3][i(0,6)]);f>0&&c.add(f)}let u=[...c].map(f=>[e(),f]).sort((f,d)=>f[0]-d[0]).map(f=>f[1]);return{ok:o,msg:n.kid?a:`<bdi dir="ltr">${a}</bdi>`,sol:n.kid?`יש ${o}.`:`<bdi dir="ltr">${a} = ${o}</bdi>.`,html:l+`<div class="${n.kid?"row3":"row4"}">${u.map(f=>`<button class="tok num" data-v="${f}"><b>${f}</b></button>`).join("")}</div>`}},W2=(n,t)=>{let e=$i(n.seed+t*101+3),i=n.kid?9:20,s=x_[Math.floor(e()*x_.length)],r=e()<.5,a=Math.floor(e()*i);return{ok:a,msg:"איפה זה ששונה מכולם?",sol:`השונה היה ${s[r?1:0]}.`,html:`<div class="fnd ${n.kid?"k":""}">${Array.from({length:i},(o,l)=>`<button data-v="${l}">${s[l===a===r?1:0]}</button>`).join("")}</div>`}},M_=(n,t,e)=>(i,s)=>{let r=Wa(i,s);return r==null?null:[r,Math.random()<e?10001:Math.round(n+Math.random()*(t-n)),i.kid?3200:2600]},Pu={3:8,6:13,11:16},Lu={10:4,15:9,18:12},ir=20,b_=n=>{let t=[0,0],e=ds(n),i=null;for(let s=0;s<e.length;s++){let r=e[s][0],a=1+Math.floor($i(n.seed+s*977+5)()*6),o=Math.min(ir,t[r]+a),l=Pu[o]||Lu[o]||o;if(t[r]=l,i={s:r,d:a,a:o,b:l},l>=ir)break}return{p:t,n:e.length,last:i,t:(n.g+e.length)%2}},wp=Array.from({length:9},(n,t)=>{let e=t/3|0,i=t%3;return[e*3+i,(e+1)*3+i,12+e*4+i,12+e*4+i+1]}),S_=n=>{let t={},e=Array(9).fill(null),i=[0,0],s=n.g%2,r=-1;for(let[,a]of ds(n)){if(t[a]!=null)continue;t[a]=s,r=a;let o=0;wp.forEach((l,c)=>{e[c]==null&&l.every(h=>t[h]!=null)&&(e[c]=s,i[s]++,o=1)}),o||(s=1-s)}return{L:t,own:e,s:i,t:s,last:r,n:Object.keys(t).length}},Sp=["🌳","⛺","📦","🪨"];Object.assign(Xn,{math:{name:"חשבון זריז",icon:"🔢",how:"מי שעונה נכון ומהר מקבל נקודה.",view:(n,t)=>y_(n,t,4,e=>H2(n,e)),bot:M_(2600,7500,.18)},find:{name:"מצאו את השונה",icon:"🔍",how:"לוחצים על מה ששונה מכולם.",view:(n,t)=>y_(n,t,3,e=>W2(n,e)),bot:M_(1900,5200,.1)},ladder:{name:"סולמות ומגלשות",icon:"🎲",how:"זורקים קובייה. מי מגיע ראשון לסוף?",view(n){let{p:t,n:e,last:i,t:s}=b_(n),r=t[0]>=ir?0:t[1]>=ir?1:null,a=[];for(let c=3;c>=0;c--)for(let h=0;h<5;h++)a.push(c*5+(c%2?4-h:h)+1);let o=["","⚀","⚁","⚂","⚃","⚄","⚅"],l=i?`${i.s===n.me?"יצא לך":`ל${n.names[i.s]} יצא`} ${i.d}${i.b>i.a?", ועולים בסולם!":i.b<i.a?", אופס, מגלשה!":""}`:"";return{key:e,turn:r==null?s:null,over:r??void 0,msg:l||(s===n.me?"התור שלך לזרוק":`התור של ${n.names[s]}`),html:`<div class="ldr" dir="ltr">${a.map(c=>`<div class="${Pu[c]?"up":Lu[c]?"dn":""} ${c===ir?"end":""}"><small>${c===ir?"🏁":c}</small>${Pu[c]?`<s>🪜${Pu[c]}</s>`:Lu[c]?`<s>🛝${Lu[c]}</s>`:""}<span>${[0,1].filter(h=>t[h]===c).map(h=>`<img src="${n.faces[h]}" alt="">`).join("")}</span></div>`).join("")}</div>${r==null?`<button class="btn dice ${s===n.me?"hot":"pale"}" ${s===n.me?'data-v="1"':"disabled"}><b>${i?o[i.d]:"🎲"}</b> ${s===n.me?"לזרוק!":`התור של ${n.names[s]}`}</button>`:""}`}},bot(n,t){let{p:e,n:i,t:s}=b_(n);return s!==t||e[0]>=ir||e[1]>=ir?null:[i,1,900]}},dots:{name:"נקודות וריבועים",icon:"🔲",how:"מי שסוגר ריבוע מקבל אותו, ועוד תור.",view(n){let{L:t,own:e,s:i,t:s,last:r,n:a}=S_(n),o=a>=24,l=u=>u===0?"var(--hot)":"var(--mint)",c=u=>24+u*84,h=Array.from({length:24},(u,f)=>{let d=f<12,m=d?f/3|0:(f-12)/4|0,g=d?f%3:(f-12)%4,p=c(g),_=c(m),v=d?[p,_,p+84,_]:[p,_,p,_+84],w=t[f]!=null,b=!w&&s===n.me&&!o;return`<line x1="${v[0]}" y1="${v[1]}" x2="${v[2]}" y2="${v[3]}" stroke="${w?l(t[f]):"var(--line)"}" stroke-width="${w?11:7}" stroke-linecap="round" ${f===r?'class="nw"':""}/>${b?`<rect data-v="${f}" role="button" aria-label="קו ${f+1}" x="${d?p+14:p-21}" y="${d?_-21:_+14}" width="${d?56:42}" height="${d?42:56}" fill="transparent"/>`:""}`}).join("");return{score:i,key:ds(n).length,turn:o?null:s,over:o?i[0]>i[1]?0:1:void 0,msg:s===n.me?"התור שלך, מציירים קו":`התור של ${n.names[s]}`,html:`<svg class="dts" viewBox="0 0 300 300">${e.map((u,f)=>u==null?"":`<rect x="${c(f%3)+6}" y="${c(f/3|0)+6}" width="72" height="72" rx="12" fill="${l(u)}" opacity=".3"/><image href="${n.faces[u]}" x="${c(f%3)+14}" y="${c(f/3|0)+14}" width="56" height="56"/>`).join("")}${h}${Array.from({length:16},(u,f)=>`<circle cx="${c(f%4)}" cy="${c(f/4|0)}" r="9" fill="var(--ink)"/>`).join("")}</svg>`}},bot(n,t){let{L:e,own:i,t:s,n:r}=S_(n);if(s!==t||r>=24)return null;let a=Array.from({length:24},(u,f)=>f).filter(u=>e[u]==null),o=u=>u.filter(f=>e[f]!=null).length,l=a.find(u=>wp.some(f=>f.includes(u)&&o(f)===3)),c=a.filter(u=>!wp.some(f=>f.includes(u)&&o(f)===2)),h=l!=null&&Math.random()<.85?[l]:c.length?c:a;return[ds(n).length,h[Math.random()*h.length|0]]}},hide:{name:"מחבואים",icon:"🙈",how:"אחד מתחבא ואחד מחפש. אחר כך מתחלפים.",view(n,t){let{r:e,rev:i}=Or(n,t,Va,2700),s=1-n.me,r=f=>(f+n.g)%2,a=n.kid?3:4,o=(f,d)=>f[0]===f[1]?1-r(d):-1,{s:l,end:c}=Ha(n,e+(i?1:0),o,2),h=r(e)===n.me;if(i){let f=n.mv(e),d=f[r(e)],m=f[1-r(e)],g=d===m;return{score:l,pop:g&&!h,msg:g?h?`מצאו אותך! נקודה ל${n.names[s]}`:"מצאת! נקודה לך":h?"לא מצאו אותך!":`לא שם! ${n.names[s]} מאחורי ${Sp[d]}`,html:`<div class="row${a}">${Sp.slice(0,a).map((p,_)=>`<div class="tok spot ${_===d?"hit":""}"><b>${_===d?`<img src="${n.faces[r(e)]}" alt="">`:p}</b><span>${_===m?"🔦":"&nbsp;"}</span></div>`).join("")}</div>`}}if(c!==null)return{score:l,over:c,html:""};let u=n.mv(e)[n.me];return{score:l,key:e,msg:u!=null?h?"שקט… מחפשים אותך":`מחכים ל${n.names[s]}…`:h?"איפה להתחבא?":`איפה ${n.names[s]}? מחפשים!`,html:`<div class="row${a}">${Sp.slice(0,a).map((f,d)=>`<button class="tok spot ${u===d?"sel":""}" ${u==null?`data-v="${d}"`:"disabled"}><b>${f}</b></button>`).join("")}</div>`}},bot:(n,t)=>{let e=Wa(n,t);return e==null?null:[e,Math.random()*(n.kid?3:4)|0,e?3200:1200]}},tug:{name:"משיכת חבל",icon:"💪",how:"לוחצים הכי מהר שאפשר, 5 שניות.",view(n,t){let{r:e,rev:i}=Or(n,t,Va,2800),s=1-n.me,r=h=>h[0]===h[1]?-1:h[0]>h[1]?0:1,{s:a,end:o}=Ha(n,e+(i?1:0),r,2),l=h=>`<div class="rope" dir="ltr"><img src="${n.faces[s]}" alt=""><div><i style="left:${50+Math.max(-42,Math.min(42,h*4))}%">🚩</i></div><img src="${n.faces[n.me]}" alt=""></div>`;if(i){let h=n.mv(e),u=r(h);return{score:a,pop:u===n.me,html:l(h[n.me]-h[s])+Ls(n,`<em>${h[n.me]}</em>`,`<em>${h[s]}</em>`),msg:u<0?"תיקו! איזה כוח":u===n.me?"החבל אצלך! נקודה":`החבל אצל ${n.names[s]}`}}if(o!==null)return{score:a,over:o,html:""};let c=n.mv(e)[n.me];return c!=null?{score:a,msg:`${c} משיכות! מחכים ל${n.names[s]}…`,html:l(0)}:(t.k!==e&&(t.k=e,t.c=0,t.go=0),{score:a,msg:"לוחצים מהר על הכפתור!",html:l(0)+'<button class="fast tug">💪</button>',bind(h){let u=h.querySelector(".tug"),f=h.querySelector(".msg");t.go&&(u.textContent=t.c),u.onpointerdown=d=>{d.preventDefault(),!(n.mv(e)[n.me]!=null||t.end===e)&&(t.go||(t.go=performance.now(),t.z=setTimeout(()=>{t.end=e,n.send(e,t.c)},5e3)),t.c++,u.textContent=t.c,u.style.transform=`scale(${.94+t.c%2*.05})`,f&&(f.textContent="מושכים!"))}}})},bot:(n,t)=>{let e=Wa(n,t);return e==null?null:[e,(n.kid?14:22)+Math.random()*16|0,5200]}}});Xn.chess=m_;var Tp={h3:["chess","rps","math","dots","four","tug","find","ttt","hide","pair","fast","mem","ladder"],hadar:["rps","ladder","hide","find","four","mem","math","tug","ttt","fast","pair"]},w_={h3:["rps","math","dots","four","tug","find"],hadar:["rps","ladder","hide","find","four","mem"]};var Cp={};r0(Cp,{decode:()=>E_,encode:()=>A_,play:()=>Ep,record:()=>Du});var T_=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],$2=[-1,-1,-1,-1,2,4,6,8],Ap=(n,t)=>{let e=T_[n.i],i=e>>3;return t&4&&(i+=e),t&2&&(i+=e>>1),t&1&&(i+=e>>2),n.p=Math.max(-32768,Math.min(32767,n.p+(t&8?-i:i))),n.i=Math.max(0,Math.min(88,n.i+$2[t&7])),n.p};function A_(n){let t={p:0,i:0},e=new Uint8Array(n.length+1>>1);for(let s=0;s<n.length;s++){let a=Math.max(-1,Math.min(1,n[s]))*32767-t.p,o=0;a<0&&(o=8,a=-a);let l=T_[t.i];a>=l&&(o|=4,a-=l),l>>=1,a>=l&&(o|=2,a-=l),l>>=1,a>=l&&(o|=1),Ap(t,o),e[s>>1]|=s&1?o<<4:o}let i="";for(let s=0;s<e.length;s+=4096)i+=String.fromCharCode(...e.subarray(s,s+4096));return btoa(i)}function E_(n){let t=atob(n),e={p:0,i:0},i=new Float32Array(t.length*2);for(let s=0;s<t.length;s++){let r=t.charCodeAt(s);i[s*2]=Ap(e,r&15)/32768,i[s*2+1]=Ap(e,r>>4)/32768}return i}async function Du(n){let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});n.state==="suspended"&&await n.resume();let e=n.createMediaStreamSource(t),i=n.createScriptProcessor(4096,1,1),s=n.createGain(),r=[];return s.gain.value=0,i.onaudioprocess=a=>r.push(new Float32Array(a.inputBuffer.getChannelData(0))),e.connect(i),i.connect(s),s.connect(n.destination),{stop(){i.onaudioprocess=null;try{e.disconnect(),i.disconnect(),s.disconnect()}catch{}t.getTracks().forEach(m=>m.stop());let a=r.reduce((m,g)=>m+g.length,0);if(!a)return"";let o=new Float32Array(a),l=0;for(let m of r)o.set(m,l),l+=m.length;let c=n.sampleRate/8e3,h=Math.min(Math.floor(a/c),8e3*6.4),u=new Float32Array(h),f=0;for(let m=0;m<h;m++){let g=Math.floor(m*c),p=Math.max(g+1,Math.floor((m+1)*c)),_=0;for(let v=g;v<p;v++)_+=o[v]||0;u[m]=_/(p-g),f=Math.max(f,Math.abs(u[m]))}if(h<2400||f<.008)return"";let d=Math.min(.9/f,7);for(let m=0;m<h;m++)u[m]*=d;return A_(u)}}}function Ep(n,t,e=1){let i=E_(t),s=i.length,r=n.createBuffer(1,s*3,24e3),a=r.getChannelData(0);for(let h=0;h<s;h++){let u=i[h],f=i[h+1]??u;a[h*3]=u,a[h*3+1]=u+(f-u)/3,a[h*3+2]=u+(f-u)*2/3}let o=n.createBufferSource(),l=n.createGain(),c=n.createBiquadFilter();return c.type="lowpass",c.frequency.value=3600,l.gain.value=e,o.buffer=r,o.connect(c),c.connect(l),l.connect(n.destination),o.start(),{dur:s/8e3,stop(){try{o.stop()}catch{}},done:new Promise(h=>{o.onended=h,setTimeout(h,s/8+600)})}}var q2=window.MEMAD_FB||{apiKey:"AIzaSyD7sKuUAYOaeJZ2M5Ks--g-6fIpmHuo49Y",authDomain:"nba-quiz-edushow.firebaseapp.com",databaseURL:"https://nba-quiz-edushow-default-rtdb.europe-west1.firebasedatabase.app",projectId:"nba-quiz-edushow",appId:"1:611165713148:web:17052baac7c11c6e789d79"},tn=window.MEMAD_DIM,qp=a_[tn],X_=new URLSearchParams(location.search),X2=X_.get("net")==="local";Pg(w_[tn]);var _t=(n,t=document)=>t.querySelector(n),yi=(n,t=document)=>[...t.querySelectorAll(n)],Yt=_t("#ui"),Y_=_t("#labels"),Ae=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ke={get(n,t){try{return JSON.parse(localStorage.getItem("memad-"+tn+"-"+n))??t}catch{return t}},set(n,t){try{localStorage.setItem("memad-"+tn+"-"+n,JSON.stringify(t))}catch{}}},Dl=X_.has("practice"),Y2=n=>/^\d{6}$/.test(n),Di=Ke.get("code","");Y2(Di)||(Di="");location.hash&&history.replaceState(null,"",location.pathname+location.search);var Yu=n=>s_(q2,tn+"-"+n,X2),ft={name:Ke.get("name",""),look:Na(Ke.get("look","")),pet:Ke.get("pet",{t:0,c:0,n:"",w:1}),room:Vg(Ke.get("room",{w:tn==="h3"?0:5,f:0,i:tn==="h3"?24:33}),tn),friends:Ke.get("friends",[]),snd:Ke.get("snd",1)};Ke.get("look","")||(ft.look=du());var Xp=(n={})=>{let t={...ft.pet,...n};return Ag(t.c,t.h,t.hc)},Ri=()=>{Ke.set("name",ft.name),Ke.set("look",fu(ft.look)),Ke.set("pet",ft.pet),Ke.set("room",ft.room),Ke.set("friends",ft.friends.slice(-60)),Ke.set("snd",ft.snd)},vl="";try{vl=localStorage.getItem("memad-dev")||""}catch{}if(!/^[a-z0-9]{8}$/.test(vl)){vl=(Math.random().toString(36).slice(2)+"00000000").slice(0,8);try{localStorage.setItem("memad-dev",vl)}catch{}}var It="u"+vl+Math.random().toString(36).slice(2,6),Ni=Ke.get("block",[]),Ui={has:n=>Ni.some(t=>t.d===String(n).slice(0,9))};function Z2(n,t){Ui.has(n)||(Ni.push({d:n.slice(0,9),n:t}),Ke.set("block",Ni))}function Z_(n){Ni=Ni.filter(t=>t.d!==n),Ke.set("block",Ni)}var vi,Nl=()=>{try{vi??(vi=new(window.AudioContext||window.webkitAudioContext)),vi.state==="suspended"&&vi.resume()}catch{}};addEventListener("pointerdown",Nl,{passive:!0});function Sn(n,t="sine",e=.12,i=.13){!ft.snd||!vi||n.forEach((s,r)=>{let a=vi.createOscillator(),o=vi.createGain(),l=vi.currentTime+r*.085;a.type=t,a.frequency.setValueAtTime(s,l),o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(e,l+.012),o.gain.exponentialRampToValueAtTime(8e-4,l+i),a.connect(o).connect(vi.destination),a.start(l),a.stop(l+i+.02)})}var Ut={tap:()=>Sn([620],"triangle",.07,.07),pop:()=>Sn([520,780],"sine",.1),msg:()=>Sn([880,1174],"sine",.09),win:()=>Sn([523,659,784,1046],"triangle",.13,.22),pt:()=>Sn([784,1046],"triangle",.11),lose:()=>Sn([440,370],"sine",.07,.2),go:()=>Sn([392,523,659,784,1046,1318],"sine",.09,.25),boing:()=>Sn([300,520],"sine",.06,.1)};function In(n){if(!(!ft.snd||!qp.voice||!window.speechSynthesis))try{speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(n.replace(/״/g,"").replace(/מ־/g,"מ "));t.lang="he-IL",t.rate=.92;let e=speechSynthesis.getVoices().find(i=>/^(he|iw)/i.test(i.lang));e&&(t.voice=e),speechSynthesis.speak(t)}catch{}}{let n=!1;try{n=!!document.createElement("canvas").getContext("webgl2")}catch{}if(!n)throw Yt.innerHTML='<div class="sheet"><h2>הממד הוא בתלת ממד, והדפדפן הזה לא מצליח להציג אותו</h2><p class="sm">אפשר לנסות דפדפן אחר או מכשיר אחר.</p></div>',new Error("no webgl2")}var gs=new Ko({canvas:_t("#c"),antialias:!0,powerPreference:"high-performance"});gs.toneMapping=Aa;gs.toneMappingExposure=1.06;gs.shadowMap.enabled=!0;gs.shadowMap.type=Er;var Rn=new kn(42,1,.1,160),wn=1,sn=1,Fu=Math.min(devicePixelRatio||1,2),Yp=()=>{wn=innerWidth,sn=innerHeight,gs.setPixelRatio(Fu),gs.setSize(wn,sn,!1),Rn.aspect=wn/sn,Rn.updateProjectionMatrix()};addEventListener("resize",Yp);Yp();var Et={look:new D(0,1,0),d:9,pitch:.5,yaw:0,ox:0,oy:0,tl:new D(0,1,0),td:9,tp:.5,ty:0,snap:1};function J2(n){let t=Et.snap?1:1-Math.exp(-4.5*n);Et.snap=0,Et.look.lerp(Et.tl,t),Et.d+=(Et.td-Et.d)*t,Et.pitch+=(Et.tp-Et.pitch)*t,Et.yaw+=(Et.ty-Et.yaw)*t;let e=_t(".sheet",Yt),i=0,s=0;if(e){let a=e.getBoundingClientRect();wn>=820&&wn>sn||sn<=480?i=a.right/2:s=(sn-e.offsetHeight>0?e.offsetHeight:0)/2}Et.ox+=(i-Et.ox)*t,Et.oy+=(s-Et.oy)*t,Rn.setViewOffset(wn,sn,-Et.ox,Et.oy,wn,sn);let r=Math.cos(Et.pitch);Rn.position.set(Et.look.x+Math.sin(Et.yaw)*r*Et.d,Et.look.y+Math.sin(Et.pitch)*Et.d,Et.look.z+Math.cos(Et.yaw)*r*Et.d),Rn.lookAt(Et.look)}var Gu=new Ko({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Gu.setSize(144,144,!1);Gu.toneMapping=Aa;var Vu=new ws,Rp=new kn(26,1,.1,30);Vu.add(new Tr("#ffffff","#a99ad6",2.1));{let n=new Ar("#fff",2.1);n.position.set(2,4,5),Vu.add(n)}function Hu(n,t,e,i=0){return Vu.add(n),Rp.position.set(Math.sin(i)*e,t+e*.12,Math.cos(i)*e),Rp.lookAt(0,t,0),Gu.render(Vu,Rp),n.removeFromParent(),Gu.domElement}var Ip={};function Yi(n){if(Ip[n])return Ip[n];let t=new Da(Na(n),1);t.update(.016);let e=Hu(t.g,1,4.1,.22).toDataURL();return t.dispose(),Ip[n]=e}var Ee="",Ii=null,ni=null,ve=null,kt=null,Mi=!1,Z=null;var Lt=0,ne=null,Te=null,C_=null,Wu=0,Ft=new Map,R_=0,Yn=new D;function Np(n,t){let e=document.createElement("div");return e.className="lb "+n,e.innerHTML=`<b>${Ae(t)}</b>`,Y_.append(e),e}function Up(n,t,e,i,s=1){Yn.set(t,e,i).project(Rn);let r=Yn.z<1&&Math.abs(Yn.x)<1.3&&Math.abs(Yn.y)<1.3;if(n.style.display=r?"":"none",r){let a=(Yn.x+1)/2*wn,o=(1-Yn.y)/2*sn;n.style.transform=`translate(${a.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,-100%) scale(${s.toFixed(2)})`,n.style.zIndex=Math.round((1-Yn.z)*1e5)}}var Ht=null,J_=n=>n.me?!!Ht:!!n.guest||n.r.pad===30,Sl=n=>Ht?n.me||!!n.guest||n.r.pad===30&&!!Ht.pl[n.id]:!J_(n),j_=n=>{let t=0;for(let e of String(n).slice(0,9))t=t*31+e.charCodeAt(0)>>>0;return $d[t%$d.length]},kr=class{constructor(t,e,i={}){this.id=t,this.bot=i.bot,this.me=i.me,this.r=e,this.mini=new Da(Na(e.l),!i.me),this.pos=this.mini.g.position,this.pos.set(e.x||0,0,e.z||0),this.tg=new D(e.tx??e.x??0,0,e.tz??e.z??0),this.sp=0,this.air=0,this.lb=Np(i.me?"me":"",e.n),this.petSet(e),this.sk=e.s&&e.s.k,this.ek=e.e&&e.e.k,this.seen=performance.now(),Ii.add(this.mini.g)}petSet(t){let e=`${t.pt||0}.${t.pc||0}.${t.pn||""}`;e!==this.pk&&(this.pk=e,this.pet&&(this.pet.dispose(),this.pl?.remove(),this.pet=null),t.pt&&(this.pet=new nl(t.pt,t.pc,t.pn,!this.me),this.pet.g.position.set(this.pos.x-.9,0,this.pos.z-.4),Ii.add(this.pet.g),this.pl=t.pn?Np("pet",t.pn):null,this.v=void 0))}upd(t){let e=this.r;if(this.r=t,this.seen=performance.now(),t.l!==e.l&&this.mini.set(Na(t.l)),t.n!==e.n&&(this.lb.firstChild.textContent=t.n),this.petSet(t),t.tx!=null&&(t.x!==e.x||t.z!==e.z||t.tx!==e.tx||t.tz!==e.tz)){this.tg.set(t.tx,0,t.tz);let i=e.pad===30,s=t.pad===30;i&&!s&&!Ht?this.fromHouse():i!==s?this.pos.set(t.x,0,t.z):!this.walk&&Math.hypot(t.x-this.pos.x,t.z-this.pos.z)>3.5&&this.pos.set(t.x,0,t.z)}t.s&&t.s.k!==this.sk&&(this.sk=t.s.k,e0(this,t.s)),t.e&&t.e.k!==this.ek&&(this.ek=t.e.k,t.e.i&&this.mini.emote(t.e.i)),this.lb.classList.toggle("busy",!!t.b)}fromHouse(){let t=j_(this.id);this.pos.set(t.x,0,t.z),this.mini.yaw=Math.atan2(-t.x,-t.z),this.walk=Lt+6,this.pet&&this.pet.g.position.set(t.x+.5,0,t.z+.3)}bubble(t,e){let i=e?["✏️",e]:us[t];if(!i)return;this.lb.querySelector("p")?.remove();let s=document.createElement("p");s.textContent=e||i[0]+" "+i[1],this.lb.prepend(s),clearTimeout(this.bt),this.bt=setTimeout(()=>s.remove(),5200)}tick(t){let e=Ee==="world"&&!J_(this),i=e?null:Ht?Ht.room:ve,s=this.tg.x-this.pos.x,r=this.tg.z-this.pos.z,a=Math.hypot(s,r),o=0;if(a>.07){this.walk&&(Lt>this.walk||a<.5)&&(this.walk=0),o=Math.min(this.spd||(this.walk?6.4:e?4.6:3.1),a*5+.6);let h=Math.min(o*t,a);this.pos.x+=s/a*h,this.pos.z+=r/a*h,this.mini.wantYaw=Math.atan2(s,r)}else this.mv&&this.me&&Ee==="world"&&setTimeout(()=>Xa(1),60),this.faceTo!=null&&(this.mini.wantYaw=this.faceTo);this.mv=a>.07,e?ni.fix(this.pos):i&&!(this.me&&Fs.length)&&Sl(this)&&i.fix(this.pos),this.me&&a>.07&&(this.stuck=Math.hypot(this.pos.x-(this.lx??0),this.pos.z-(this.lz??0))<.006?(this.stuck||0)+t:0,this.lx=this.pos.x,this.lz=this.pos.z,this.stuck>.35&&(this.tg.copy(this.pos),this.stuck=0,Xa(1)));let l=i?i.ground:Lg;this.pos.y+=(l(this.pos.x,this.pos.z)-this.pos.y)*(1-Math.exp(-16*t));let c=0;if(e)if(cs.find(u=>Math.hypot(this.pos.x-u.x,this.pos.z-u.z)<u.r)){this.tt=(this.tt||0)+t;let u=Math.abs(Math.sin(this.tt*3.6));c=.3+u*2.1,this.me&&u<.12&&this.tt-(this.tb||0)>.4&&(this.tb=this.tt,Ut.boing())}else this.tt=this.tb=0;this.mini.update(t,o,c),this.pet&&this.petStep(t,l,e)}petStep(t,e,i){let s=this.pet.g.position,r=this.pos,a=1.15;if(i){let o=cs.find(l=>Math.hypot(this.pos.x-l.x,this.pos.z-l.z)<l.r+.5);if(o){let l=s.x-o.x,c=s.z-o.z,h=Math.hypot(l,c)||1,u=o.r+.95;h>9&&s.set(o.x+u,0,o.z+.4),r={x:o.x+l/h*u,z:o.z+c/h*u},a=.25}}if(this.pet.update(t,r,e,a),i)for(let o of cs){let l=s.x-o.x,c=s.z-o.z,h=Math.hypot(l,c),u=o.r+.7;h<u&&(s.x=o.x+(h?l/h:1)*u,s.z=o.z+(h?c/h:0)*u)}}tags(){let t=Rn.position.distanceTo(this.pos),e=Math.min(1.1,Math.max(.8,13/t)),i=this.pos.y+this.mini.H+this.mini.in.position.y+.22;if(this.top=i,Up(this.lb,this.pos.x,i,this.pos.z,e),this.pl)if(t<15&&(this.me||Ee==="home"||t<13)){let s=this.pet.g.position;Up(this.pl,s.x,s.y+this.pet.H+.12+this.pet.in.position.y,s.z,e)}else this.pl.style.display="none"}vis(t){t!==this.v&&(this.v=t,this.mini.g.visible=t,this.pet&&(this.pet.g.visible=t),this.lb.style.visibility=t?"":"hidden",this.pl&&(this.pl.style.visibility=t?"":"hidden"))}drop(){this.mini.dispose(),this.pet?.dispose(),this.lb.remove(),this.pl?.remove(),clearTimeout(this.bt)}},Zp=()=>({n:ft.name,l:fu(ft.look),pt:ft.pet.w?ft.pet.t:0,pc:Xp(),pn:ft.pet.w&&ft.pet.t?ft.pet.n:""});function Q_(){for(let n of Ft.values())n.drop();Ft.clear(),yi(".lb",Y_).forEach(n=>n.remove())}var Fp=performance.now(),Ou=0,I_=0;function K_(n){requestAnimationFrame(K_);let t=(n-Fp)/1e3;Fp=n;let e=Math.min(t,.05);if(Lt+=e,t<.5&&(Ou+=(t-Ou)*.03,Lt-I_>4&&(I_=Lt,Ou>.034&&(Fu>1?(Fu=Math.max(1,Fu-.5),Yp()):gs.shadowMap.enabled&&(gs.shadowMap.enabled=!1,Ii?.traverse(i=>{i.material&&(i.material.needsUpdate=!0)}))))),!!Ii){Ee==="world"?ox(e):j2(e);for(let i of Ft.values())i.tick(e);if(Gd.value=Lt,(Ee!=="world"?ve:Ht?Ht.room:ni).update(Lt),Ee==="world"&&!Ht){let i=Ii.userData.sun;i.target.position.copy(Et.look),i.position.set(Et.look.x+7,14,Et.look.z+8)}J2(e),gs.render(Ii,Rn);for(let i of Ft.values())i.tags();if(Ee==="world")for(let i of pn)i.lb&&(Oe||Ht||ne&&ne.pl.includes(It)&&Al(Z,i)?i.lb.style.display="none":Up(i.lb,i.x,i.n>2?.9:2.05,i.n>2?i.z-i.r*.6:i.z-i.r,Math.min(1,15/Rn.position.distanceTo(Yn.set(i.x,0,i.z)))))}}var Fs=[],yl=null;function Jp(n){Ve(),nw(),Ee="home",Q_(),ve?.dispose(),ve=tp(tn,ft.room),Ii=ve.scene,Z=new kr("me",{...Zp(),pt:ft.pet.t,pn:ft.pet.t?ft.pet.n:"",x:.3,z:.6},{me:1}),Z.mini.yaw=.15,Z.faceTo=.15,Ft.set("me",Z),Et.snap=1,Ne=null,n?Tl():Ul(),ex()}var Op=(n,t=1)=>wl((n.W+.5)*t);function j2(){let n=_t(".design",Yt);if(Fs.length){let t=Fs[0];if(Z.tg.set(t[0],0,t[1]),Math.hypot(Z.pos.x-t[0],Z.pos.z-t[1])<.25&&(Fs.shift(),!Fs.length&&yl)){let e=yl;yl=null,e()}Et.tl.set(Z.pos.x,Z.pos.y+1,Z.pos.z*.5+.4),Et.td=wl(6),Et.tp=.32,Et.ty=.15}else if(n){let t=n.dataset.tab==="pet";Et.tl.set(Z.pos.x-(t?.35:0),.92,Z.pos.z),Et.td=wl(t?3.3:2.5,3.1),Et.tp=.13,Et.ty=0,Z.faceTo=n.dataset.tab==="k"?Math.PI-.55:Math.sin(Lt*.7)*.35}else Ne?(Et.tl.set(0,1.45,-.1),Et.td=Op(ve),Et.tp=.42,Et.ty=.24,Ne.box?.update()):(Et.tl.set(.35,1.35,0),Et.td=Op(ve),Et.tp=.34,Et.ty=.16,Math.hypot(Z.tg.x-Z.pos.x,Z.tg.z-Z.pos.z)<.1&&(Z.faceTo=.15))}function wl(n,t=0){let e=_t(".sheet",Yt),i=e&&(wn>=820&&wn>sn||sn<=480),s=i?wn-e.getBoundingClientRect().right:wn,r=e&&!i?sn-e.offsetHeight:sn,a=Math.tan(Rn.fov*Math.PI/360);return Math.max(n/2/(a*s/sn),n*.62/2/(a*r/sn),t)}function Ja(n=""){return`<div class="top"><h1>${qp.name}</h1><span class="sp"></span>${n}<button class="ic" data-a="snd" aria-label="צלילים">${ft.snd?"🔊":"🔇"}</button></div>`}function Ul(){if(Yt.innerHTML=Ja('<span class="cnt" hidden></span>')+`<div class="homeb"><p class="here" role="status" hidden></p><button class="btn hot big" data-a="enter">להיכנס לממד ✨</button><div class="r"><button class="btn mint" data-a="host">🏠 לארח חברים</button><button class="btn pale" data-a="design">🎨 לעצב</button><button class="btn pale" data-a="pet">${ft.pet.t?il[ft.pet.t]+" "+(ft.pet.w?"באה איתי":"נשארת בבית"):"🐾 להביא חיה"}</button><button class="btn pale" data-a="room">🛋️ החדר</button>${Ni.length?`<button class="btn pale" data-a="blocked">🙈 חסומים (${Ni.length})</button>`:""}</div></div>`,rr(),ft.pet.t){let n=_t("[data-a=pet]",Yt);n.textContent=`${il[ft.pet.t]} ${ft.pet.n||pu[ft.pet.t]}`}}var tx=[["b","🫧","גוף",["b","p"]],["e","👀","פנים",["e","m"]],["r","💇","תסרוקת",["r"]],["t","🐰","אוזניים",["t"]],["w","👕","בגדים",["w"]],["h","🧢","כובעים",["h"]],["g","🕶️","משקפיים",["g"]],["n","🎀","צוואר",["n"]],["k","🎒","על הגב",["k"]],["d","🎈","ביד",["d"]],["pet","🐾","חיה",[]]],Os="b",Vr=0;function Tl(n){n&&(Os=n);let t=!ft.name;Yt.innerHTML=Ja('<span class="cnt" hidden></span><button class="ic" data-a="dice" aria-label="הפתעה">🎲</button>')+`<div class="sheet design" data-tab="${Os}"><div class="field"><input id="nm" maxlength="12" autocomplete="off" placeholder="השם שלך (רק שם פרטי)" value="${Ae(ft.name)}" aria-label="שם פרטי"><button class="btn mint" data-a="done">${t?"זה אני!":"סיימתי"}</button></div><div class="tabs">${tx.map(e=>`<button data-tab="${e[0]}" class="${e[0]===Os?"on":""}">${e[1]} ${e[2]}</button>`).join("")}</div><div class="opts"></div></div>`,_t("#nm").oninput=e=>{ft.name=Su(e.target.value),Z.lb.firstChild.textContent=ft.name||"?",_t(".field").classList.remove("bad"),Ri()},rr(),_t("#nm").onkeydown=e=>{e.key==="Enter"&&e.target.blur()},Br()}var Q2=n=>{let[t,e]=n.split("!");return"sw"+(e?" g"+e:"")},K2=n=>`--c:${n.split("!")[0]}`,zr=(n,t,e=on)=>`<div class="strip">${[...e.keys()].sort((i,s)=>e[s].includes("!")-e[i].includes("!")||i-s).map(i=>[e[i],i]).map(([i,s])=>`<button class="${Q2(i)} ${s===t?"on":""}" style="${K2(i)}" data-f="${n}" data-i="${s}" aria-label="צבע ${s+1}"></button>`).join("")}</div>`;function Br(n){let t=_t(".opts",Yt);if(!t)return;let e=n?yi(".strip",t).map(c=>c.scrollLeft):[],i=n?t.scrollTop:0,s=tx.find(c=>c[0]===Os),r="";if(Os==="pet")r=`<div class="strip">${pu.map((c,h)=>`<button class="op ${h===ft.pet.t?"on":""}" data-pet="${h}"><div>${h?il[h]:"✖️"}<span>${h?c:"בלי חיה"}</span></div></button>`).join("")}</div>`,ft.pet.t&&(r+=zr("petc",ft.pet.c,el)+`<p class="sm">💇 תסרוקת לחיה</p><div class="strip">${Array.from({length:Tg+1},(c,h)=>`<button class="op ${(ft.pet.h|0)===h?"on":""}" data-ph="${h}" aria-label="תסרוקת ${h}"><canvas width="144" height="144"></canvas></button>`).join("")}</div>`+(ft.pet.h?zr("phc",ft.pet.hc|0):"")+`<div class="field"><input id="pn" maxlength="10" autocomplete="off" placeholder="איך קוראים לחיה?" value="${Ae(ft.pet.n)}" aria-label="שם החיה"></div><button class="btn ${ft.pet.w?"mint":"pale"}" data-a="petgo">${ft.pet.w?"✓ באים יחד לממד":"החיה מחכה בבית"}</button>`);else for(let c of s[3]){r+=`<div class="strip">${Array.from({length:La[c].n},(u,f)=>c==="t"&&f>4&&f<8&&ft.look.t!==f?"":`<button class="op ${ft.look[c]===f?"on":""}" data-f="${c}" data-i="${f}" aria-label="אפשרות ${f+1}"><canvas width="144" height="144"></canvas></button>`).join("")}</div>`,c==="b"&&(r+=zr("c",ft.look.c));let h=La[c].c;h&&ft.look[c]&&(r+=zr(h,ft.look[h]))}t.innerHTML=r,yi(".strip",t).forEach((c,h)=>c.scrollLeft=e[h]||0),t.scrollTop=i;let a=_t("#pn");a&&(a.oninput=()=>{ft.pet.n=Su(a.value).slice(0,10),Ri(),_l()});let o=++Vr,l=yi("canvas",t).map(c=>[c,c.parentNode.dataset]);(function c(){if(o!==Vr||!l.length)return;let[h,u]=l.shift();if(u.ph!==void 0){let g=new nl(ft.pet.t,Xp({h:+u.ph}),"",1);return g.update(.016,{x:0,z:.1}),g.g.rotation.y=.5,h.getContext("2d").drawImage(Hu(g.g,g.H*.52,1.55+g.H*1.55),0,0),g.dispose(),void requestAnimationFrame(c)}let f={...ft.look,[u.f]:+u.i};(u.f==="t"||u.f==="r")&&(f.h=0),u.f==="e"&&(f.g=0);let d=new Da(f,1);d.update(.016);let m={e:[1,2.5],m:[.85,2.3],g:[1,2.7],h:[1.15,3.5],t:[1.1,3.6],r:[1.02,3.5,.55],n:[.8,2.9],k:[.85,3.8,2.6],d:[.95,4]}[u.f]||[.85,3.7];h.getContext("2d").drawImage(Hu(d.g,...m),0,0),d.dispose(),requestAnimationFrame(c)})()}function _l(){Z.petSet({pt:ft.pet.t,pc:Xp(),pn:ft.pet.t?ft.pet.n:""})}function P_(){Z.mini.set(ft.look),Ri()}var ps=new Map,jp={},qr=null,pl=0;async function ex(){if(!(qr||pl||!Di||Dl)){pl=1;try{let n=await Yu(Di);if(Ee!=="home"){pl=0;return}ps.clear();let t=1;setTimeout(()=>{t=0},1500),qr=n.child("players",(e,i)=>{e===It||!i||!i.n||(ps.set(e,{n:i.n,l:i.l,s:performance.now()}),rr(),t||nx(i))},(e,i)=>{let s=ps.get(e);s&&i?(s.s=performance.now(),i.n&&(s.n=i.n)):i&&i.n&&e!==It&&(ps.set(e,{n:i.n,l:i.l,s:performance.now()}),rr())},e=>{let i=ps.get(e);i&&(jp[i.n]=performance.now()),ps.delete(e),rr()}),rr()}catch(n){if(ol(n)&&(Di="",Ke.set("code",""),Ee==="home"))return pl=0,Zu("הקוד התחלף. מה הקוד החדש?")}pl=0}}function tw(){qr?.(),qr=null}setInterval(()=>{if(Ee!=="home"||!qr||document.hidden)return;let n=performance.now(),t=0;for(let[e,i]of ps)n-i.s>8e4&&(ps.delete(e),t=1);t&&rr()},1e4);function rr(){if(Ee!=="home")return;let n=ps.size,t=_t(".cnt",Yt),e=_t(".here",Yt);if(t&&(t.hidden=!qr,t.textContent="👥 "+n),e){e.hidden=!qr;let i=[...ps.values()].map(s=>Ae(s.n));e.innerHTML=n?`<b>${n===1?"ילד אחד בממד עכשיו":n+" ילדים בממד עכשיו"}</b><br>${i.slice(0,4).join(", ")}${n>4?` ועוד ${n-4}`:""}`:"אין כרגע ילדים בממד. אפשר להיכנס ראשונים!"}}function nx(n){performance.now()-(jp[n.n]||-1e9)<2e4||ne||Te||_t(".gate",Yt)||_t(".inv",Yt)||(Ut.msg(),ze(`<img src="${Yi(n.l)}" alt=""><div><b>${Ae(n.n)}</b> בממד עכשיו!</div>`,3e3))}var oi="",Nu=0,Uu=0;function Zu(n){Jp(),oi="",xl(n)}function xl(n,t){let e=tn==="h3"?"הכיתה":"הגן";Yt.innerHTML=Ja()+`<div class="sheet gate"><h2>${n||`מה הקוד של ${e}?`}</h2><div class="pin ${t?"bad":""}" dir="ltr" role="status" aria-label="הוקלדו ${oi.length} ספרות מתוך 6">${[0,1,2,3,4,5].map(i=>`<i class="${i<oi.length?"f":""}">${oi[i]||""}</i>`).join("")}</div><div class="pad" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(i=>`<button data-k="${i}">${i}</button>`).join("")}<span></span><button data-k="0">0</button><button data-k="x" aria-label="מחיקה">⌫</button></div></div>`}async function Bp(n){if(Nu||!_t(".gate",Yt)||(n==="x"?oi=oi.slice(0,-1):oi.length<6&&(oi+=n),Ut.tap(),xl(),oi.length<6))return;Nu=1,xl("בודקים…");let t=null;try{await Yu(oi)}catch(s){t=s}if(!t){Di=oi,Ke.set("code",oi),Uu=0,Nu=0,oi="",Ut.win(),Z.mini.emote("dance"),ft.name?Ul():Tl(),ex();return}let e=ol(t);e||console.warn("memad: gate",t.message),e&&Uu++,oi="",Ut.lose(),Z.mini.emote("sad");let i=e?"הקוד לא נכון. ננסה שוב?":"אין חיבור. בודקים את האינטרנט ומנסים שוב.";xl(i,1),In(i),e&&Uu>=5&&(await Xr(15e3),Uu=3,_t(".gate",Yt)&&xl()),Nu=0}addEventListener("keydown",n=>{_t(".gate",Yt)&&(/^\d$/.test(n.key)?Bp(n.key):n.key==="Backspace"&&Bp("x"))});var ei=_t("#fade"),Xr=n=>new Promise(t=>setTimeout(t,n));async function L_(n){if(!ft.name)return ew();Yt.innerHTML=Ja(),Ut.go(),Z.petSet(Zp());let t=ix();n||(Fs=ve.path.map(e=>e.slice()),await new Promise(e=>{yl=e,setTimeout(e,6500)})),ei.textContent="",ei.style.background=tn==="h3"?"#d9ccff":"#ffe9b8",ei.classList.add("on"),await Xr(430),ei.textContent="נכנסים…",await t,Fs=[],yl=null,!kt&&!Mi?Zu("הקוד התחלף. מה הקוד החדש?"):(Qp(),n&&await tf(It,al(ft.room),1)),await Xr(200),ei.textContent="",ei.classList.remove("on")}function ew(){Tl("b"),_t(".field").classList.add("bad"),_t("#nm").focus(),In("איך קוראים לך?")}async function ix(){if(Mi=!1,kt=null,Dl){Mi=!0;return}try{kt=await Yu(Di)}catch(n){if(ol(n)){Di="",Ke.set("code","");return}console.warn("memad: offline",n&&n.message),Mi=!0}}var Hr=[];function Qp(){Ve(),Ee="world",Q_(),ve?.dispose(),ve=null,ni??(ni=Ug(tn)),Ii=ni.scene;let n={...Zp(),x:0,z:-15,tx:(Math.random()-.5)*4,tz:-6.2+Math.random(),b:0,pad:0};Z=new kr(It,n,{me:1}),Z.mini.yaw=0,Ft.set(It,Z),Wu=Lt;for(let e of pn)e.lb=Np("pad",""),e.txt="";if(Et.snap=1,Et.zoom=Et.zoom||1,Et.tl.set(0,1,-9),ox(0),Kp(),Ut.pop(),kt){ms=0;let e=sx=()=>{if(!kt)return;let i=Ke.get("mine",[]);for(let s of i)s!==It&&kt.remove("players/"+s);Ke.set("mine",[It]),kt.disc("players/"+It),kt.set("players/"+It,{...Z.r,x:+Z.pos.x.toFixed(2),z:+Z.pos.z.toFixed(2)}).then(()=>{let s=kt;if(s)return El?s.vo||(s.vo=1,F_(s)):s.set("voice/"+It,{k:"0",a:""}).then(()=>{El=!0,s.remove("voice/"+It),kt===s&&!s.vo&&(s.vo=1,F_(s))}).catch(()=>{}),Wp||s.set("players/"+It+"/s",{i:-1,k:"0",t:"·"}).then(()=>{Wp=!0})}).catch(()=>{})};Hr.push(kt.conn(i=>{for(let s of Ft.values())s.seen=performance.now();i&&Ee==="world"&&!ms&&e()})),Hr.push(kt.child("players",(i,s)=>{if(i!==It&&s&&s.n&&!Ft.has(i)&&Ee==="world"&&Ft.size<48){let r=new kr(i,s);Ft.set(i,r),Wr(),Lt-Wu>3&&(s.pad!==30&&r.fromHouse(),nx(s))}},(i,s)=>{if(i!==It&&s&&s.n){let r=Ft.get(i);r?r.upd(s):Ft.set(i,new kr(i,s))}},i=>{if(i!==It&&Ft.get(i)&&(jp[Ft.get(i).r.n]=performance.now()),i===It){!ms&&!document.hidden&&setTimeout(()=>{Ee==="world"&&!ms&&e()},600);return}let s=Ft.get(i);s&&(s.drop(),Ft.delete(i),Wr(),Te===i&&Ve())})),Hr.push(kt.child("inv/"+It,(i,s)=>Nw(i,s),()=>{},()=>{C_&&(C_=null,_t(".inv")?.remove())})),kt.disc("inv/"+It),kt.once("games").then(i=>{for(let s in i||{})i[s].c>Date.now()-3*36e5||kt.remove("games/"+s)}).catch(()=>{})}uw(),tw(),(Mi?[...O_,...qp.bots.slice(0,3).map(e=>({n:e}))]:O_).forEach((e,i)=>{let s=e.l?{...Na(""),...e.l}:du(),r=i*2.3+1,a=e.l?0:1+i%8,o=new kr("z"+i,{n:e.n,l:fu(s),x:Math.sin(r)*5,z:Math.cos(r)*4+2,pt:a,pc:i%el.length,pn:""},{bot:1});o.nx=Lt+1+i,Ft.set("z"+i,o)}),Wr(),Mi&&ze(`<p class="sm">${Dl?"זה ממד לאימון.":"אין כרגע חיבור לחברים."} בינתיים משחקים עם ממדונים של המחשב.</p>`,7e3)}function nw(){Ee==="world"&&(Ht&&Qa(1),ne&&lr(!0),Oe&&Qu(),li?.r&&li.r.stop(),li=null,Ml?.stop?.(),kt&&El&&kt.remove("voice/"+It),Hr.splice(0).forEach(n=>n&&n()),kt&&(kt.undisc("players/"+It),kt.remove("players/"+It),kt.remove("inv/"+It)),kt=null,Te=null,pn.forEach(n=>n.lb=null))}var ms=0,sx=null,kp=null,D_=0;function rx(){Ee!=="world"||!kt||ms||(ne&&lr(!0),Ht&&Qa(),Oe&&Qu(),ms=1,kt.remove("players/"+It),kt.remove("inv/"+It))}function ax(){clearTimeout(kp);for(let n of Ft.values())n.seen=performance.now();ms&&(ms=0,Ee==="world"&&kt&&sx?.())}addEventListener("pagehide",rx);addEventListener("pageshow",n=>{n.persisted&&ax()});document.addEventListener("visibilitychange",()=>{clearTimeout(kp),document.hidden?kp=setTimeout(rx,12e3):ax()});setInterval(()=>{let n=performance.now(),t=n-D_;if(D_=n,!(Ee!=="world"||!kt||ms||document.hidden)){ci({e:{i:"",k:Math.random().toString(36).slice(2,6)}});for(let e of[...Ft.values()])e.me||e.bot||(t>32e3?e.seen=n:n-(e.seen||n)>75e3&&kt.remove("players/"+e.id))}},2e4);async function Ju(){Ee!=="world"||ei.classList.contains("on")||(ei.classList.add("on"),await Xr(400),Jp(),await Xr(120),ei.classList.remove("on"))}var ci=n=>{Object.assign(Z.r,n),ms||kt?.update("players/"+It,n).catch(()=>{})},N_=0,U_=null;function Xa(n){let t=performance.now();if(clearTimeout(U_),!n&&t-N_<330){U_=setTimeout(()=>Xa(1),340);return}N_=t,Ee==="world"&&ci({x:+Z.pos.x.toFixed(2),z:+Z.pos.z.toFixed(2),tx:+Z.tg.x.toFixed(2),tz:+Z.tg.z.toFixed(2)})}function cr(n,t){if(ne&&ne.st==="play")return;let e={x:n,z:t};(Ht?Ht.room:ni).fix(e),Z.tg.set(e.x,0,e.z),Z.faceTo=null,Xa()}var hr=()=>[...Ft.values()].filter(n=>!Ui.has(n.id)&&Sl(n));function Wr(){let n=_t(".cnt");n&&(n.textContent=Mi?"🤖 אימון":"👥 "+[...Ft.values()].filter(t=>!t.bot).length)}var Pp=0;setInterval(async()=>{if(!(!Mi||Dl||!Di||Ee!=="world"||ne||Te||Pp||document.hidden)){Pp=1;try{let n=await Yu(Di);Mi&&Ee==="world"&&!ne&&!Te&&!Ht&&(Mi=!1,kt=n,Qp(),ze('<p class="sm">התחברנו! עכשיו רואים את כולם.</p>'))}catch(n){ol(n)&&(Di="",Ke.set("code",""),Ju().then(()=>Zu("הקוד התחלף. מה הקוד החדש?")))}Pp=0}},15e3);function Kp(){Yt.innerHTML=Ja('<span class="cnt"></span>').replace("<h1>",'<button class="ic" data-a="home" aria-label="הביתה">🏠</button><h1>')+`<div class="ems" hidden>${[["wave","👋","נפנוף"],["jump","🦘","קפיצה"],["dance","🕺","ריקוד"],["spin","🌀","סיבוב"]].map(([n,t,e])=>`<button class="ic" data-em="${n}" aria-label="${e}">${t}</button>`).join("")}</div><div class="dock"><button class="ic" data-a="ems" aria-label="תנועות">🕺</button><button class="ic" data-a="sayall" aria-label="לדבר">💬</button><button class="ic" data-a="games" aria-label="משחקים לכולם">🎮</button></div>`,Wr()}var Ci={};addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(Ci[n.key]=1)});addEventListener("keyup",n=>{delete Ci[n.key]});addEventListener("blur",()=>{for(let n in Ci)delete Ci[n]});var Pi=null;function ox(n){let t=(Ci.ArrowRight||Ci.d?1:0)-(Ci.ArrowLeft||Ci.a?1:0),e=(Ci.ArrowDown||Ci.s?1:0)-(Ci.ArrowUp||Ci.w?1:0);if((t||e)&&!Te){let a=Math.hypot(t,e);cr(Z.pos.x+t/a*1.6,Z.pos.z+e/a*1.6)}else if(Pi&&Pi.move){let a=Pl(Pi.x,Pi.y);a&&cr(a.x,a.z)}let i=wl(wn<sn?8.2:13,10.5),s=!1,r=ne?hr().filter(a=>ne.pl.includes(a.id)):Te&&Ft.get(Te)?[Z,Ft.get(Te)]:null;if(r&&r.length>1){let a=0,o=0;r.forEach(l=>{a+=l.pos.x/r.length,o+=l.pos.z/r.length}),Et.tl.set(a,1.3,o),Et.td=wl(r.length>2?6.6:4.6,6),s=o<1&&Math.abs(a)<5,Et.tp=.3;for(let l of r)l.faceTo=r.length>2?Math.atan2(a-l.pos.x,o-l.pos.z)*.5:Math.atan2(a-l.pos.x,o-l.pos.z+.9)}else if(Ht){let a=Math.max(0,Math.min(1,(1-Et.zoom)*2.6));Et.tl.set(.1+(Z.pos.x-.1)*a,1.35-a*.25,Z.pos.z*a),Et.td=Op(Ht.room)*Math.min(Et.zoom,1.15),Et.tp=.4,Et.ty=.18}else Et.tl.set(Z.pos.x*.94,1+Z.pos.y*.6,Z.pos.z-.6),Et.td=i*Et.zoom,Et.tp=.62;Ht||(Et.ty=0),ni.mid(!s);for(let a of Ft.values()){let o=Ht&&Sl(a)?Ht.room.scene:ni.scene;a.mini.g.parent!==o&&o.add(a.mini.g),a.pet&&a.pet.g.parent!==o&&o.add(a.pet.g);let l=r&&r.length>1&&!r.includes(a)&&a.pos.z>Et.tl.z+.6&&a.pos.z<Et.tl.z+Et.td&&Math.abs(a.pos.x-Et.tl.x)<4;a.vis(!l&&!Ui.has(a.id)&&Sl(a))}if(Ht)return Rw(n);Z.pos.z<-14.5&&Z.tg.z<-14.5&&Math.abs(Z.pos.x)<1.4&&Lt-Wu>4&&Ju(),Oe?hw(n):iw(n),!Oe&&Lt-R_>.3&&(R_=Lt,sw())}function F_(n){n.disc("voice/"+It),Hr.push(n.val("voice/"+It,mx))}var O_=[{n:"רובי 🤖",l:{b:2,c:13,t:3,tc:0,e:0,m:0,p:4,pc:2}},{n:"רובינה 🤖",l:{b:0,c:13,e:0,m:0,h:0,w:5,wc:10,n:3,nc:9,r:12,rc:9}},{n:"גיזמו 🤖",l:{b:4,c:13,t:3,tc:5,e:3,m:2,n:2,nc:6}}];function ju(n,t,e){if(!n||n.busy||Ht&&t!==35)return;let i=s=>{let r=[...Ft.values()].filter(o=>o.bot&&o.goal&&o.goal.p===s).length,a=r*2.1+.6;n.goal={p:s,x:s.x+Math.sin(a)*s.r*.45,z:s.z+Math.cos(a)*s.r*.45,t:Lt+30},n.follow=0,e&&cr(s.x-s.r*.4,s.z+.2)};if(t===35)n.goal=null,n.follow=Lt+40;else if(t===36){let s=cs.slice().sort((r,a)=>Math.hypot(r.x-Z.pos.x,r.z-Z.pos.z)-Math.hypot(a.x-Z.pos.x,a.z-Z.pos.z))[0];n.follow=0,n.goal={x:s.x+.5,z:s.z,t:Lt+14},e&&cr(s.x-.5,s.z)}else if(t===37||t===38)i(pn.find(s=>s.id===t-34));else if(Ba[t]){let s=pn.find(r=>r.g===Ba[t]);if(s)i(s);else if(Tp[tn].includes(Ba[t]))n.goal={x:Z.pos.x+1.7,z:Z.pos.z,t:Lt+6},setTimeout(()=>{!ne&&!Oe&&!n.busy&&Ee==="world"&&Bl(Ba[t],[Z,n])},1800);else return!1}else if(t===14)i(pn.filter(s=>s.n===2).sort((s,r)=>Math.hypot(s.x-Z.pos.x,s.z-Z.pos.z)-Math.hypot(r.x-Z.pos.x,r.z-Z.pos.z))[0]);else return!1;return!0}function lx(n,t,e){n.r.s={i:t,to:e,k:Math.random()},e0(n,n.r.s)}var $u=n=>+n.id.slice(1)||0,cx=n=>n.r.n.replace(" 🤖","");function Ya(n,t,e){if(!(!t||!t.t)&&(n.r.s={i:-1,t:t.t,to:e,k:Math.random(),own:1,r:t.r},e0(n,n.r.s),t.cmd)){let i=t.cmd;setTimeout(()=>{Ft.get(n.id)===n&&!ne&&!Oe&&!Ht&&ju(n,i,1)&&Te===n.id&&Ve()},1900)}}function iw(){for(let i of Ft.values())i.spd&&(i.spd=0);let n=[...Ft.values()].filter(i=>i.bot),t=n.filter(i=>!i.busy&&!i.guest&&Te!==i.id),e=pn.find(i=>i.id===Z.r.pad);if(!e||ne)Z.pt0=Lt;else if(Lt-(Z.pt0??Lt)>(Mi?.6:3)){let i=hr().filter(r=>r.me||(r.bot?r.goal&&r.goal.p===e:r.r.pad===e.id&&!r.r.b)).length,s=e.n-i;for(let r of t)if(s>0&&!(r.goal&&r.goal.p===e)){ju(r,0);let a=e.n-s;r.goal={p:e,x:e.x+Math.cos(a*2.1)*e.r*.5,z:e.z+Math.sin(a*2.1)*e.r*.4,t:Lt+20},r.follow=0,s--}}for(let i of n){if(i.busy||i.guest)continue;if(i.goal&&Lt>i.goal.t&&(i.goal=null),i.follow&&Lt>i.follow&&(i.follow=0),i.goal){i.tg.set(i.goal.x,0,i.goal.z),i.faceTo=null,i.nx=Lt+2;continue}if(i.follow){let r=i.pos.x-Z.pos.x,a=i.pos.z-Z.pos.z,o=Math.hypot(r,a)||1;o>1.7&&i.tg.set(Z.pos.x+r/o*1.45,0,Z.pos.z+a/o*1.45),i.nx=Lt+2;continue}if(Lt<i.nx||Te===i.id)continue;i.nx=Lt+3.5+Math.random()*6,i.faceTo=null;let s=Math.random();if(s<.16)i.mini.emote(["wave","jump","dance","spin"][Math.random()*4|0]);else if(s<.3){let r=Math.hypot(i.pos.x-Z.pos.x,i.pos.z-Z.pos.z)<5&&!ne,a=Mu($u(i),{near:r,name:ft.name,pet:Z.pet,petn:Z.r.pn});a&&Ya(i,{t:a})}else if(s<.38){let r=cs[Math.random()*2|0];i.tg.set(r.x,0,r.z);let a=Mu($u(i),{go:"טרמפולינה"});a&&Ya(i,{t:a})}else{let r={x:(Math.random()-.5)*20,z:(Math.random()-.4)*12};ni.fix(r),pn.some(a=>Math.hypot(r.x-a.x,r.z-a.z)<a.r+.4)||i.tg.set(r.x,0,r.z)}}}var Al=(n,t)=>Math.hypot(n.pos.x-t.x,n.pos.z-t.z)<t.r*.95;function sw(){let n=pn.find(e=>Al(Z,e)),t=n&&!ne?n.id:0;Z.r.pad!==t&&ci({pad:t});for(let e of pn){let i=hr().filter(o=>!o.r.b&&!o.busy&&Al(o,e)&&(o.me?!ne:o.bot?o.goal&&o.goal.p===e:o.r.pad===e.id)).sort((o,l)=>o.id<l.id?-1:1),s=i.filter(o=>!o.bot).length,r=e.n>2?`מ־${e.n} יוצא 1`:`${Xn[e.g].icon} ${Xn[e.g].name}`,a=r+(i.length?`  ${Math.min(i.length,e.n)}/${e.n}`:"");e.txt!==a&&e.lb&&(e.txt=a,e.lb.firstChild.textContent=a),s&&i.length>=e.n&&i[0]===Z&&!ne?(e.w=(e.w||0)+1,e.w>(e.n>2?4:2)&&(e.w=0,Bl(e.g,i.slice(0,e.n),!0))):e.w=0}}var qa={20:["🏃","תופסת","אחד תופס וכולם בורחים"],21:["💎","חפש את המטמון","מחפשים תיבות מוסתרות. קר, חם, רותח!"]},Oe=null,Fl=n=>hr().filter(t=>!t.me&&!t.bot&&t.r.pad===n);function rw(){ne||Oe||Ht||(Ut.tap(),Ve(),Zr(`<div class="hd"><div><h2>משחקים לכולם</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="opts">${[20,21].map(n=>{let t=Fl(n).length;return`<button class="pty" data-p="${n}"><b>${qa[n][0]}</b><span><strong>${qa[n][1]}</strong><small>${t?`${t} משחקים עכשיו, אפשר להצטרף`:qa[n][2]}</small></span></button>`}).join("")}${tn==="h3"?`<button class="pty" data-a="tour"><b>♟️</b><span><strong>טורניר שחמט</strong><small>${me&&!Ol()?me.st==="play"?"יש טורניר עכשיו, אפשר להציץ":`${Object.keys(me.pl||{}).length} כבר נרשמו`:"אחד נגד השני, עד הגביע"}</small></span></button>`:""}</div>`,"talk"))}function hx(n){if(ne||Oe||Ht||Ee!=="world")return;if(me&&me.st==="play"&&!Ol()&&Ku()>=0){ze('<p class="sm">יש לך טורניר שחמט. עוד רגע תורך!</p>');return}Ve(),_t(".inv")?.remove();let t=kt?{set:(i,s)=>kt.set("games/"+n+"x/"+i,s).catch(()=>{}),on:i=>kt.val("games/"+n+"x",i),all:i=>kt.set("games/"+n+"x",i).catch(()=>{}),del:()=>kt.remove("games/"+n+"x")}:{...n0(),all(i){this.set("root",i)},del(){}};Oe={k:n,st:t,d:null,t0:Lt,free:Lt,best:0,boxes:[],ring:null,chk:0,beep:0,ready:0},ci({pad:n}),Oe.off=t.on(i=>{if(!Oe)return;let s=kt?i:i&&i.root?{...i.root,pl:{...i.root.pl||{},...i.pl||{}}}:null,r=!Oe.ready;Oe.ready=1,aw(s,r)});for(let i of Ft.values())i.bot&&(i.goal=null,i.follow=0);let e=document.createElement("div");e.className="phud",e.innerHTML=`<b class="pi">${qa[n][0]}</b><div class="pt"></div><button class="x" data-a="pout" aria-label="יציאה מהמשחק">✕</button>`,Yt.append(e),Ut.go(),In(qa[n][1]+". "+qa[n][2]),kt&&!Fl(n).length&&ci({s:{i:n===20?90:91,k:Math.random().toString(36).slice(2,7)}})}function Qu(n){let t=Oe;if(!t)return;Oe=null,t.off&&t.off();let e=Fl(t.k);t.k===20&&!e.length||t.k===21&&!e.length?t.st.del():t.k===20&&t.it===It&&e.length&&t.st.all({t:"tag",c:Date.now(),pl:[e[Math.random()*e.length|0].id]}),t.ring?.removeFromParent();for(let i of t.boxes)i.m?.removeFromParent();if(_t(".phud",Yt)?.remove(),Ee==="world"){ci({pad:0}),Ve();for(let i of Ft.values())i.spd=0,i.bot&&(i.nx=Lt+1)}}function aw(n,t){let e=Oe;if(e.k===20){let i=n&&n.pl&&n.pl[0];if(i&&i!==e.it||n&&n.c!==e.c&&i){e.c=n.c;let s=e.it;e.it=i,e.frz=Lt+(t?0:1.9),e.chk=Lt,i===It?(e.best=Math.max(e.best,Lt-e.free),Ut.lose(),ur("spin"),In("תפסו אותך! עכשיו תורך לתפוס")):s===It?(e.free=Lt,Ut.pt(),ur("dance")):Ut.pop(),s&&!t&&Ft.get(i)?.mini.emote("spin")}}else{if(!n||!n.c){(!Fl(21).length||t&&!n)&&ux();return}if(n.c!==e.c){e.c=n.c;for(let s of e.boxes)s.m?.removeFromParent();e.boxes=ow(n.c).map(([s,r])=>({x:s,z:r,by:null})),e.over=0,e.nm={},_t(".hend")&&Ve()}let i=n.pl||{};e.nm=n.nm||e.nm||{},e.boxes.forEach((s,r)=>{let a=i[r];if(a&&!s.by){s.by=a;let o=Ft.get(a);o&&!Ui.has(a)&&(s.nm=o.r.n),t||lw(s,a)}else a&&(s.by=a)}),e.boxes.length&&e.boxes.every(s=>s.by)&&!e.over&&(e.over=1,setTimeout(()=>{Oe===e&&e.over&&cw()},1500))}}var ow=n=>{let t=$i(n%1e9),e=[],i=0;for(;e.length<6&&i++<900;){let s=t()*6.283,r=4+t()*14.5,a={x:Math.sin(s)*r,z:Math.cos(s)*r},o=a.x,l=a.z;l<-9&&Math.abs(o)<4||pn.some(c=>Math.hypot(o-c.x,l-c.z)<c.r+.6)||cs.some(c=>Math.hypot(o-c.x,l-c.z)<c.r+.8)||e.some(c=>Math.hypot(o-c[0],l-c[1])<5)||(ni.fix(a),!(Math.hypot(a.x-o,a.z-l)>.01)&&e.push([o,l]))}return e};function ux(){let n=Oe;!n||n.k!==21||n.st.all({t:"hunt",c:Date.now(),pl:null})}function lw(n,t){let e=n.m||(n.m=Fg());if(e.position.set(n.x,0,n.z),Ii.add(e),n.pop=Lt,t===It)Ut.win(),Il(),ur("dance"),In("מצאת אוצר!");else{Ut.pop();let i=Ft.get(t);i&&(i.mini.emote("dance"),ze(`<p class="sm">💎 האוצר הזה של ${Ae(i.r.n)}!</p>`,2200))}setTimeout(()=>e.removeFromParent(),2600)}function cw(){let n=Oe,t={};for(let a of n.boxes)t[a.by]=(t[a.by]||0)+1;let e=a=>a===It?"אני":Ft.get(a)?.r.n||n.boxes.find(o=>o.by===a&&o.nm)?.nm||"מישהו שיצא",i=Object.entries(t).sort((a,o)=>o[1]-a[1]),s=i[0][1],r=(t[It]||0)===s;r&&(Ut.win(),Il()),Zr(`<h2 class="ct">${r?i.filter(a=>a[1]===s).length>1?"תיקו בראש! 🎉":"הכי הרבה אוצרות אצלך! 🎉":`הכי הרבה אוצרות: ${Ae(e(i[0][0]))}!`}</h2><div class="rk">${i.map(([a,o])=>`<div class="${a===It?"me":""}"><b>${Ae(e(a))}</b><span>${"💎".repeat(o)}</span></div>`).join("")}</div><div class="endr"><button class="btn mint" data-a="pnew">עוד סיבוב!</button><button class="btn pale" data-a="pout">לצאת</button></div>`,"hend")}function hw(n){let t=Oe,e=Fl(t.k),i=[Z,...e],s=!e.length,r=[...Ft.values()].filter(o=>o.bot&&!Ui.has(o.id)),a=_t(".pt",Yt);if(!(Lt-t.t0<1||!t.ready))if(t.k===20){let o=s?[Z,...r]:i,l=o.find(h=>h.id===t.it);if(!l){Lt-t.chk>1.2&&i.slice().sort((h,u)=>h.id<u.id?-1:1)[0]===Z&&(t.chk=Lt,t.st.all({t:"tag",c:Date.now(),pl:[o[Math.random()*o.length|0].id]})),a&&(a.textContent="מי יהיה התופס?");return}let c=Lt<t.frz;for(let h of o)h.spd=h===l?c?.01:h.bot?tn==="hadar"?3.3:4.2:5.5:h.bot?tn==="hadar"?2.9:3.7:0;if(t.ring||(t.ring=Og(),Ii.add(t.ring)),t.ring.position.set(l.pos.x,l.pos.y,l.pos.z),t.ring.scale.setScalar(1+Math.sin(Lt*6)*.07),t.ring.getObjectByName("a").position.y=l.mini.H+1.05+Math.sin(Lt*5)*.1,t.ring.rotation.y=Lt*2,!c&&(l===Z||l.bot&&s)){for(let h of o)if(h!==l&&Math.hypot(h.pos.x-l.pos.x,h.pos.z-l.pos.z)<1.35){t.chk=Lt,t.frz=Lt+2,t.st.all({t:"tag",c:Date.now(),pl:[h.id]});break}}if(s){for(let h of r)if(h===l){let u=o.filter(f=>f!==h).sort((f,d)=>Math.hypot(f.pos.x-h.pos.x,f.pos.z-h.pos.z)-Math.hypot(d.pos.x-h.pos.x,d.pos.z-h.pos.z))[0];c||h.tg.set(u.pos.x,0,u.pos.z)}else if(Lt>(h.pn||0)){h.pn=Lt+.45+Math.random()*.5;let u=h.pos.x-l.pos.x,f=h.pos.z-l.pos.z,d=Math.hypot(u,f)||1,m=Math.atan2(u,f)+(Math.random()-.5)*1.5;if(d>9){if(Math.random()<.6)continue;m=Math.random()*6.283}let g={x:h.pos.x+Math.sin(m)*4,z:h.pos.z+Math.cos(m)*4};if(Math.hypot(g.x,g.z)>18){let p=Math.atan2(-h.pos.x,-h.pos.z)+(Math.random()<.5?1:-1);g.x=h.pos.x+Math.sin(p)*4,g.z=h.pos.z+Math.cos(p)*4}g.z<-9&&(g.z=-8),ni.fix(g),h.tg.set(g.x,0,g.z)}}a&&(a.innerHTML=l===Z?c?"<b>תפסו אותך!</b><br>עוד רגע רצים…":'<b class="rd">תורך לתפוס!</b><br>רצים אחרי כולם':`<b>בורחים מ${Ae(l.r.n)}!</b><br>⏱️ ${Math.floor(Lt-t.free)} שניות בחופש${t.best>1?` · שיא ${Math.floor(Math.max(t.best,Lt-t.free))}`:""}`)}else{let o=t.boxes.filter(u=>!u.by);for(let u of t.boxes)if(u.pop){let f=Lt-u.pop;u.m.position.y=Math.sin(Math.min(f*2,1)*Math.PI/2)*.5,u.m.rotation.y=f*3}if(!o.length){a&&(a._h=a.textContent=t.boxes.length?"כל האוצרות נמצאו! 💎":"מחביאים אוצרות…");return}let l=null,c=1e9;for(let u of o){let f=Math.hypot(u.x-Z.pos.x,u.z-Z.pos.z);f<c&&(c=f,l=u)}c<1.1&&!l.ask&&(l.ask=1,setTimeout(()=>{l.ask=0},1500),t.st.set("pl/"+t.boxes.indexOf(l),It));let h=c<2.6?4:c<5?3:c<8.5?2:c<12?1:0;if(Lt>t.beep&&(t.beep=Lt+[2.4,1.7,1.1,.6,.3][h],Sn([[260],[330],[440],[620],[880]][h],"sine",.05,.07)),a){let u=["קר כקרח ❄️","קריר 🌬️","פושר 🌤️","חם! ☀️","רותח!!! 🔥"][h],f=`<b class="l${h}">${u}</b><div class="bar"><i style="width:${[8,28,52,76,100][h]}%" class="l${h}"></i></div><small>💎 ${t.boxes.length-o.length} מתוך ${t.boxes.length} נמצאו</small>`;a._h!==f&&(a.innerHTML=a._h=f)}if(s){for(let u of r)if(!(Lt<(u.pn||0))){if(u.pn=Lt+5+Math.random()*4,u.hb&&!u.hb.by&&Math.hypot(u.pos.x-u.hb.x,u.pos.z-u.hb.z)<1.3){t.st.set("pl/"+t.boxes.indexOf(u.hb),u.id),u.hb=null;continue}if(Math.random()<.24&&Lt-t.t0>12)u.hb=o[Math.random()*o.length|0],u.tg.set(u.hb.x,0,u.hb.z);else{u.hb=null;let f={x:(Math.random()-.5)*26,z:(Math.random()-.4)*20};ni.fix(f),u.tg.set(f.x,0,f.z)}}}}}var me=null,bi=null,ml=0,gl=0,zp="",Cn=n=>String(n).slice(0,9),Bu=n=>String(n)[0]==="z",Gp=n=>Bu(n)?Ft.get(n):[...Ft.values()].find(t=>!t.bot&&Cn(t.id)===Cn(n)),Lp="games/chT";function uw(){if(me=null,zp="",tn==="h3")if(kt){let n=kt;bi={set:(t,e)=>n.set(Lp+"/"+t,e).catch(()=>{}),all:t=>n.set(Lp,t).catch(()=>{})},Hr.push(n.val(Lp,B_))}else{let n=n0(),t=null;bi={set:(e,i)=>n.set(e,i),all(e){n.set("root",null),n.set("pl",{}),n.set("nm",{}),n.set("mv",{});for(let i in e)n.set(i,e[i])}},Hr.push(n.on(e=>B_(e.c?e:null)))}}var Yr=n=>{let t=e=>{let i=n.c%1e9|0;for(let s of e)i=Math.imul(i^s.charCodeAt(0),16777619)>>>0;return i};return Object.keys(n.pl||{}).filter(e=>n.pl[e]).sort((e,i)=>t(e)-t(i)||(e<i?-1:1))};function ja(n){let t=Yr(n),e=t.length,i=2;for(;i<e;)i*=2;let s=n.mv&&n.mv.w||{},r=[],a=[];for(let l=0;l<i/2;l++){let c=l,h=i-1-l<e?i-1-l:null;r.push({i:l,r:0,a:c,b:h,w:h===null?c:s[l]??null})}a=r.slice();let o=1;for(;a.length>1;){let l=[];for(let c=0;c<a.length;c+=2){let h={i:r.length,r:o,a:a[c].w,b:a[c+1].w,w:null};h.w=h.a!=null&&h.b!=null?s[h.i]??null:null,r.push(h),l.push(h)}a=l,o++}return{p:t,M:r,rounds:o,champ:a[0].w}}var qu=(n,t)=>n.nm?.[t]||Gp(t)?.r.n||"?",Ku=()=>me?Yr(me).findIndex(n=>Cn(n)===Cn(It)):-1,Ol=()=>!!me&&me.st==="play"&&ja(me).champ!=null;function B_(n){let t=me;if(me=n&&n.c&&n.c>Date.now()-4*36e5?n:null,_t(".tour",Yt)&&ku(),me&&me.st==="play"&&t&&t.st==="wait"&&t.c===me.c&&Ku()>=0&&!ne&&ku(),Ol()){let e=ja(me),i=e.p[e.champ],s=me.c+"";if(zp!==s){if(t&&t.c===me.c&&t.st==="play"){let r=Cn(i)===Cn(It);r&&(Ut.win(),Il()),setTimeout(()=>{ne||ku(),ze(`<b>🏆 הגביע של טורניר השחמט: ${r?"שלך!":Ae(qu(me,i))}</b>`,6e3),r&&(Il(),ur("dance"))},r?2600:900)}zp=s}}}var fw=()=>{Ut.pop(),bi.all({t:"tour",st:"wait",c:Date.now(),pl:{[It]:It},nm:{[It]:ft.name}}),ci({s:{i:92,k:Math.random().toString(36).slice(2,7)}})};function dw(){!me||me.st!=="wait"||Yr(me).length>=8||(Ut.pop(),bi.set("pl/"+It,It),bi.set("nm/"+It,ft.name))}function pw(){let n=Yr(me).find(t=>Cn(t)===Cn(It));n&&me.st==="wait"&&(Ut.tap(),bi.set("pl/"+n,null),bi.set("nm/"+n,null))}function mw(){let n=[...Ft.values()].find(t=>t.bot&&!me.pl[t.id]);n&&Yr(me).length<8&&(Ut.pop(),bi.set("pl/"+n.id,n.id),bi.set("nm/"+n.id,n.r.n))}function gw(){Yr(me).length<2||(Ut.go(),bi.set("st","play"))}function ku(){if(ne||Oe||me&&Ol()&&_t(".tour",Yt)?.dataset.n)return;let n=Zr("","tour talk"),t=me,e='<button class="x" data-a="close" aria-label="סגירה">✕</button>';if(!t){n.innerHTML=`<div class="hd"><div><h2>♟️ טורניר שחמט</h2></div>${e}</div><p class="sm">נרשמים, משחקים אחד נגד השני, ומי שמנצח עולה שלב עד הגביע. עד 8 משתתפים, ואפשר להוסיף רובוטים.</p><button class="btn hot" data-a="tnew">לפתוח טורניר!</button>`;return}let i=Ku()>=0;if(t.st==="wait"){let l=Yr(t);n.innerHTML=`<div class="hd"><div><h2>♟️ טורניר שחמט</h2><p class="sm">${l.length} מתוך 8 נרשמו</p></div>${e}</div><div class="opts"><div class="rk">${l.map(c=>`<div class="${Cn(c)===Cn(It)?"me":""}"><b>${Ae(qu(t,c))}</b></div>`).join("")}</div></div><div class="endr">${i?`<button class="btn hot" data-a="tgo" ${l.length<2?"disabled":""}>מתחילים!</button><button class="btn pale" data-a="tbot">🤖 רובוט</button><button class="btn pale" data-a="tout">לצאת</button>`:`<button class="btn mint" data-a="tjoin" ${l.length>7?"disabled":""}>אני בפנים!</button>`}</div>`;return}let s=ja(t),r=l=>["גמר","חצי גמר","רבע גמר"][s.rounds-1-l]||"",a=l=>l==null?"…":Ae(qu(t,s.p[l])),o="";for(let l=0;l<s.rounds;l++)o+=`<p class="sm"><b>${r(l)}</b></p>${s.M.filter(c=>c.r===l).map(c=>`<div class="mt"><span class="${c.w===c.a&&c.w!=null?"win":""}">${a(c.a)}</span><i>${c.b===null&&c.r===0?"":"⚔️"}</i><span class="${c.w===c.b&&c.w!=null?"win":""}">${c.b===null&&c.r===0?"עולה ישר":a(c.b)}</span></div>`).join("")}`;n.innerHTML=`<div class="hd"><div><h2>${s.champ!=null?"🏆 "+a(s.champ):"♟️ טורניר שחמט"}</h2></div>${e}</div><div class="opts">${o}</div>${s.champ!=null?'<button class="btn hot" data-a="tnew">טורניר חדש!</button>':`<p class="sm ct">${i?"כשיגיע תורך, המשחק ייפתח לבד.":"אפשר לעודד את השחקנים!"}</p>`}`}function fx(n,t,e){if(!me||me.st!=="play"||t==null)return;let i=ja(me),s=i.M.find(a=>a.w==null&&a.a!=null&&a.b!=null&&n.every(o=>[i.p[a.a],i.p[a.b]].some(l=>Cn(l)===Cn(o))));if(!s)return;let r=n[t===-1?xp(e):t];bi.set("mv/w/"+s.i,[s.a,s.b].find(a=>Cn(i.p[a])===Cn(r)))}var _w=n=>{if(!me||me.st!=="play")return!1;let t=ja(me);return t.M.some(e=>e.b!=null&&e.a!=null&&n.every(i=>[t.p[e.a],t.p[e.b]].some(s=>Cn(s)===Cn(i))))};setInterval(()=>{if(Ee!=="world"||!me||me.st!=="play"||document.hidden)return;let n=ja(me);if(n.champ!=null)return;let t=n.p.find(o=>!Bu(o)&&Gp(o)),e=Ku();for(let o of n.M)o.w==null&&o.a!=null&&o.b!=null&&Bu(n.p[o.a])&&Bu(n.p[o.b])&&t&&Cn(t)===Cn(It)&&Math.random()<.2&&bi.set("mv/w/"+o.i,Math.random()<.5?o.a:o.b);let i=n.M.find(o=>o.w==null&&o.a!=null&&o.b!=null&&(o.a===e||o.b===e));if(!i||e<0||ne||Oe){ml=0;return}let s=i.a===e?i.b:i.a,r=n.p[s],a=Gp(r);if(!a){gl=gl||Lt,Lt-gl>40&&(gl=0,bi.set("mv/w/"+i.i,e),ze(`<p class="sm">${Ae(qu(me,r))} לא כאן, אז עולים שלב!</p>`));return}if(gl=0,!(a.r.b||a.busy||a.r.pad>=20&&a.r.pad<30)){if(!ml){ml=Lt+6,Ut.msg(),In("הגיע תורך בטורניר"),ze(`<b>♟️ הגיע תורך בטורניר! נגד ${Ae(a.r.n)}</b>`,5500);return}Lt>ml&&(a.bot||e<s)&&(ml=Lt+12,Ve(),Bl("chess",e<s?[Z,a]:[Z,a],!a.bot))}},1e3);var El=!1,li=null,dx=null,Ml=null,px=0;function mx(n){if(!n||!n.a)return;kt?.remove("voice/"+It);let t=n.a.indexOf("|"),e=n.a.slice(0,t),i=n.a.slice(t+1);if(t<5||Ui.has(e))return;let s=Ft.get(e);if(!(!s||s.bot))if(ef(e,0,-2,"",i),Ut.msg(),Te===e)Li(e),!li&&ft.snd&&Vp(i);else{let r=ze(`<img src="${Yi(s.r.l)}" alt=""><div><b>${Ae(s.r.n)}</b><br>🎙️ הודעה קולית</div><button class="btn mint" data-vl>▶ לשמוע</button>`,15e3);_t("[data-vl]",r).onclick=()=>{r.remove(),Nl(),!ne&&!Oe&&(Rl(e),or="say",Li(e)),Vp(i)}}}function Vp(n){Nl();try{return Ml?.stop?.(),Ml=Ep(vi,n),Ml}catch{}}function xw(){Ut.tap();let n=Te,t=Ft.get(n)?.r.n||"",e=Zr(`<h2>🎙️ הודעה קולית</h2><p class="sm">מחזיקים את הכפתור, מדברים עד 6 שניות ועוזבים. <b>ההודעה מגיעה רק אל ${Ae(t)}</b>, והיא לא נשמרת.</p><p class="sm">לא אומרים שם משפחה, כתובת או מספר טלפון. אם מישהו אומר משהו לא נעים, לוחצים 🙈 ומספרים למבוגר.</p><div class="endr"><button class="btn mint" data-ok>ההורים מרשים</button><button class="btn pale" data-no>לא עכשיו</button></div>`);In("לפני שמדברים, שואלים את ההורים");let i=()=>{Ft.has(n)?(Te=n,or="say",Li(n)):Ve()};_t("[data-no]",e).onclick=i,_t("[data-ok]",e).onclick=async()=>{Nl();try{(await Du(vi)).stop(),Ke.set("vok",1),i(),ze('<p class="sm">מוכן! מחזיקים את הכפתור ומדברים.</p>')}catch{i(),ze('<p class="sm">אין גישה למיקרופון. אפשר לאשר אותו בהגדרות הדפדפן.</p>',6e3)}}}async function vw(n){if(li||ne||!Te)return;if(!Ke.get("vok",0))return xw();if(performance.now()-px<1200)return;Nl(),Ml?.stop?.();let t=li={to:Te};n.classList.add("on"),_t("span",n).textContent="רגע…";try{let e=await Du(vi);if(li!==t||t.up){e.stop(),li===t&&(li=null),Hp();return}t.r=e,dx=setTimeout(gx,6e3),_t("span",n).textContent="מקשיבים… עוזבים כדי לשלוח"}catch{li=null,Hp(),ze('<p class="sm">אין גישה למיקרופון. אפשר לאשר אותו בהגדרות הדפדפן.</p>',6e3)}}var Hp=()=>{let n=_t(".mic",Yt);n&&(n.classList.remove("on"),_t("span",n).textContent=n.dataset.l)};function gx(){clearTimeout(dx);let n=li;if(!n)return;if(!n.r){n.up=1;return}li=null,Hp();let t=n.r.stop();if(px=performance.now(),!t){ze('<p class="sm">לא שמענו. מחזיקים את הכפתור ומדברים קצת יותר קרוב.</p>');return}if(!kt||!Ft.has(n.to)){ze('<p class="sm">ההודעה לא נשלחה, כי הצד השני כבר לא בממד.</p>');return}kt.set("voice/"+n.to,{k:Math.random().toString(36).slice(2,7),a:It+"|"+t}).then(()=>{Ut.pop(),ef(n.to,1,-2,"",t),Te===n.to&&Li(n.to)}).catch(()=>ze('<p class="sm">ההודעה לא נשלחה. ננסה שוב?</p>'))}addEventListener("pointerdown",n=>{let t=n.target.closest?.(".mic");t&&(n.preventDefault(),vw(t))});for(let n of["pointerup","pointercancel"])addEventListener(n,()=>{li&&gx()});document.addEventListener("contextmenu",n=>{n.target.closest?.(".mic")&&n.preventDefault()});var Ne=null,Dp={},zu=0;function k_(n){if(Dp[n])return Dp[n];let t=Ge[n],e=gu(n,t.c,tn),i=new An;e.geometry.computeBoundingBox();let s=e.geometry.boundingBox,r=s.getCenter(new D),a=s.getSize(new D);e.position.set(-r.x,-r.y,-r.z),i.add(e),t.f?i.rotation.x=.75:i.rotation.x=.16;let o=Hu(i,0,Math.max(a.x,a.y,a.z*.9)*2.35+.5,t.w?.2:t.f?0:.55).toDataURL();return e.geometry.dispose(),Dp[n]=o}function _x(){Ve(),Fs=[],Ne={sel:null,drag:null,box:null},Z.faceTo=null,Z.vis(!1),Yt.innerHTML=Ja('<span class="cnt" hidden></span>')+'<div class="sheet redit"></div>',rr(),Gr()}function sr(){ve.save(),ft.room=ve.cfg,Ri()}function $a(n){Ne.box&&(Ne.box.removeFromParent(),Ne.box.geometry.dispose(),Ne.box=null),Ne.sel=n,n&&(Ne.box=new Go(n.m,"#ffc933"),Ne.box.material.depthTest=!1,Ne.box.material.linewidth=3,ve.scene.add(Ne.box)),Gr()}function Gr(){let n=_t(".redit",Yt);if(!n)return;Vr++;let t=Ne.sel;if(t){let e=Ge[t.it[0]];n.innerHTML=`<div class="hd"><img src="${k_(t.it[0])}" alt=""><div><h2>${e.n}</h2><p class="sm">גוררים באצבע כדי להזיז</p></div><button class="x" data-e="ok" aria-label="סיום">✓</button></div><div class="tools">${e.w?"":'<button class="btn pale" data-e="rot">↻ לסובב</button>'}<button class="btn pale" data-e="dup">⧉ עוד אחד</button><button class="btn hot" data-e="del">🗑 למחוק</button></div>${zr("ic",t.it[1])}`,n.querySelector(".sw.on")?.scrollIntoView({inline:"center",block:"nearest"})}else{let e=ve.cfg,i=(a,o,l)=>`<p class="sm">${a}</p><div class="tabs">${l.map((c,h)=>`<button data-e="set" data-sk="${o}" data-v2="${h}" class="${e[o]===h?"on":""}">${Array.isArray(c)?c.join(" "):c}</button>`).join("")}</div>`;n.innerHTML=`<div class="hd"><div><h2>🛋️ החדר שלי</h2><p class="sm">${ve.items.length} מתוך ${rl} חפצים. לוחצים על חפץ בחדר כדי לשנות אותו</p></div><button class="btn mint" data-e="done">סיימתי</button></div><div class="tabs">${[...jd,["🎨","קירות ורצפה"]].map(([a,o],l)=>`<button data-e="cat" data-v2="${l}" class="${l===zu?"on":""}">${a} ${o}</button>`).join("")}</div><div class="opts">${zu===jd.length?i("גודל החדר","s",["רגיל","גדול","ענק"])+`<p class="sm">צבע הקירות</p>${zr("wc",e.w,_u)}`+i("דוגמה על הקיר","wp",Qd)+`<p class="sm">צבע הרצפה</p>${zr("fc",e.f,xu)}`+i("סוג הרצפה","fp",Kd)+i("השמיים בחוץ","sky",kg):`<div class="its">${Ge.map((a,o)=>a.g===zu?`<button data-e="add" data-v2="${o}"><img data-it="${o}" alt=""><span>${a.n}</span></button>`:"").join("")}</div>`}</div>`;let s=++Vr,r=yi("[data-it]",n);(function a(){if(s!==Vr)return;let o=performance.now();for(;r.length&&performance.now()-o<14;){let l=r.shift();l.src=k_(+l.dataset.it)}r.length&&requestAnimationFrame(a)})()}}function yw(n){let t=n.dataset.e,e=+n.dataset.v2,i=Ne.sel,s=()=>{let r=_t(".redit .opts",Yt),a=r?.scrollTop||0;Gr();let o=_t(".redit .opts",Yt);o&&(o.scrollTop=a)};if(Ut.tap(),t==="done")$a(null),sr(),Ne=null,Z.vis(!0),Z.tg.set(.3,0,.6),ve.fix(Z.tg),Z.pos.set(Z.tg.x,0,Z.tg.z),Z.mini.emote("dance"),Ut.win(),Ul();else if(t==="ok")$a(null);else if(t==="cat")zu=e,Gr(),_t(".redit .tabs .on",Yt)?.scrollIntoView({inline:"center",block:"nearest"});else if(t==="add"||t==="dup"){if(ve.items.length>=rl){ze('<p class="sm">החדר מלא! אפשר למחוק חפץ או להגדיל את החדר.</p>');return}let r=t==="add"?e:i.it[0],[a,o,l]=ve.free(r),c=ve.add([r,t==="add"?Ge[r].c:i.it[1],a,o,t==="add"||Ge[r].w?l:i.it[4]]);c.wob=Lt,Ut.pop(),sr(),$a(c)}else if(t==="rot")i.it[4]=(i.it[4]+1)%8,ve.all(),i.wob=Lt,sr();else if(t==="del"){let r=i.it.slice();$a(null),ve.del(i),sr(),Gr(),Ut.pop();let a=ze(`<p class="sm">${Ge[r[0]].n}: הוצאנו מהחדר.</p><button class="btn pale" data-un>להחזיר</button>`,6e3);_t("[data-un]",a).onclick=()=>{if(a.remove(),Ne){let o=ve.add(r);o.wob=Lt,sr(),Gr()}}}else t==="set"&&(ve.cfg[n.dataset.sk]=e,ve.shell(),ve.all(),sr(),s())}function Mw(n,t){n==="ic"&&Ne.sel?(ve.paint(Ne.sel,t),Ne.sel.wob=Lt):n==="wc"?(ve.cfg.w=t,ve.shell()):n==="fc"&&(ve.cfg.f=t,ve.shell()),sr();let e=_t(".redit .opts",Yt),i=e?.scrollTop||0,s=yi(".redit .strip",Yt).map(r=>r.scrollLeft);if(Ne.sel)yi(".redit .sw",Yt).forEach(r=>r.classList.toggle("on",+r.dataset.i===t));else{Gr();let r=_t(".redit .opts",Yt);r&&(r.scrollTop=i),yi(".redit .strip",Yt).forEach((a,o)=>a.scrollLeft=s[o]||0)}}function xx(n,t,e){Za.set(t/wn*2-1,1-e/sn*2),$r.setFromCamera(Za,Rn);let i=$r.intersectObjects(n.items.map(a=>a.m),!1)[0];if(i)return i.object.userData.o;let s=null,r=30;for(let a of n.items){Yn.copy(a.m.position).project(Rn);let o=Math.hypot((Yn.x+1)/2*wn-t,(1-Yn.y)/2*sn-e);o<r&&(r=o,s=a)}return s}function bw(n){let t=xx(ve,n.clientX,n.clientY);if(t){Ne.sel!==t&&$a(t),Ut.tap();let e=Pl(n.clientX,n.clientY);Ne.drag={o:t,dx:e&&!Ge[t.it[0]].w?t.it[2]-e.x:0,dz:e&&!Ge[t.it[0]].w?t.it[3]-e.z:0,x:n.clientX,y:n.clientY,on:0}}else Ne.sel&&$a(null)}var z_=new Jn(new D(0,0,1),0),G_=new Jn(new D(1,0,0),0);function Sw(n){let t=Ne.drag;if(!t||!t.on&&Math.hypot(n.clientX-t.x,n.clientY-t.y)<7)return;t.on=1;let e=t.o.it;if(Ge[e[0]].w){Za.set(n.clientX/wn*2-1,1-n.clientY/sn*2),$r.setFromCamera(Za,Rn),z_.constant=ve.D/2-.19,G_.constant=ve.W/2-.19;let i=$r.ray.intersectPlane(z_,new D),s=$r.ray.intersectPlane(G_,new D),r=i&&i.x>-ve.W/2+.1,a=s&&s.z>-ve.D/2+.1;r&&!(a&&e[4]&&i.x<-ve.W/2+.35)?(e[2]=i.x,e[3]=i.y,e[4]=0):a&&(e[2]=-s.z,e[3]=s.y,e[4]=1)}else{let i=Pl(n.clientX,n.clientY);if(!i)return;e[2]=i.x+t.dx,e[3]=i.z+t.dz}ve.all()}function ww(){Ne?.drag&&(Ne.drag.on&&(Ut.pop(),sr()),Ne.drag=null)}var Tw={piano:()=>{let n=[523,587,659,698,784,880,988];Sn([ar(n),ar(n),ar(n),ar(n)],"triangle",.12,.3)},drum:()=>Sn([110,82,160],"square",.07,.09),gtr:()=>Sn([196,247,294,392],"sawtooth",.05,.35),horn:()=>Sn([440,554],"square",.05,.25),roar:()=>Sn([130,98,82],"sawtooth",.08,.3),boing:()=>Ut.boing(),ball:()=>Sn([220,190],"sine",.12,.09),arc:()=>Sn([660,880,1100,1320],"square",.04,.08),up:()=>Sn([523,784],"triangle",.09),tick:()=>Sn([1200,900],"square",.03,.04),bub:()=>Sn([500,720,620,900],"sine",.05,.07)},ar=n=>n[Math.random()*n.length|0];function V_(n,t,e){let i=xx(n,t,e);!i||Ge[i.it[0]].f||(i.wob=Lt,(Tw[Ge[i.it[0]].q]||Ut.pop)())}var Ds=n=>"games/R"+n,Aw=n=>n.match(/.{1,70}/g)||[];async function tf(n,t,e){if(Ee!=="world"||ne||Oe||Ht)return;Ve(),_t(".inv")?.remove();let i=ei.classList.contains("on");if(!i&&(ei.textContent="",ei.style.background=tn==="h3"?"#d9ccff":"#ffe9b8",ei.classList.add("on"),await Xr(400),Ee!=="world"||Ht))return ei.classList.remove("on");let s=tp(tn,vu(t,tn));Ht={host:n,own:!!e,room:s,pl:{[It]:1},seen:0},Ii=s.scene;let r=s.fix({x:s.W/2-.9,z:.95});if(Z.pos.set(r.x,0,r.z),Z.tg.set(r.x-1,0,r.z),s.fix(Z.tg),Z.pet&&Z.pet.g.position.set(r.x,0,r.z+.5),Z.faceTo=null,Et.snap=1,ci({pad:30,b:0,x:+Z.pos.x.toFixed(2),z:+Z.pos.z.toFixed(2),tx:+Z.tg.x.toFixed(2),tz:+Z.tg.z.toFixed(2)}),kt){let a=kt,o=Ht;e?(a.disc(Ds(It)),a.set(Ds(It),{t:"room",c:Date.now(),fc:Aw(t),pl:{[It]:It}}).catch(()=>{})):(a.disc(Ds(n)+"/pl/"+It),a.set(Ds(n)+"/pl/"+It,It).catch(()=>{})),o.off=a.val(Ds(n),l=>{if(Ht!==o)return;let c=l&&l.pl||{};if(!c[n]){o.seen&&!e&&(ze('<p class="sm">הבית נסגר. חוזרים לממד!</p>'),Qa());return}for(let h in c)if(!o.pl[h]&&h!==It&&o.seen){let u=Ft.get(h);u&&!Ui.has(h)&&(Ut.msg(),ze(`<img src="${Yi(u.r.l)}" alt=""><div><b>${Ae(u.r.n)}</b> בבית עכשיו!</div>`,3e3))}o.pl={...c,[It]:1},o.seen=1,t0()})}Cw(),Ut.pop(),i||(await Xr(150),ei.classList.remove("on"))}var Ew=()=>Ht.own?"הבית שלי":"הבית של "+(Ft.get(Ht.host)?.r.n||"חבר");function t0(){let n=_t(".cnt",Yt);n&&Ht&&(n.textContent="🏠 "+hr().length)}function Cw(){Kp(),_t(".top h1",Yt).textContent=Ew(),_t("[data-a=home]",Yt).remove();let n=_t("[data-a=games]",Yt);Ht.own?n.outerHTML='<button class="ic" data-a="hinv" aria-label="להזמין חברים">➕</button>':n.remove(),_t(".dock",Yt).insertAdjacentHTML("beforeend",'<button class="ic" data-a="hout" aria-label="לצאת לממד">🚪</button>'),t0(),Ht.own&&ze('<p class="sm">🏠 הבית פתוח! לוחצים ➕ כדי להזמין חברים.</p>',4500)}function Qa(n){let t=Ht;if(t){ne&&lr(!0),n||Ve(),t.off?.(),kt&&(t.own?(kt.undisc(Ds(It)),kt.remove(Ds(It))):(kt.undisc(Ds(t.host)+"/pl/"+It),kt.remove(Ds(t.host)+"/pl/"+It))),Ht=null,Ii=ni.scene;for(let e of Ft.values())e.guest&&(e.guest=0,e.pos.set((Math.random()-.5)*6,0,-5),e.tg.copy(e.pos),e.nx=Lt+2),ni.scene.add(e.mini.g),e.pet&&ni.scene.add(e.pet.g),!e.me&&!e.bot&&e.r.pad!==30&&e.pos.set(e.tg.x,0,e.tg.z);t.room.dispose(),Z.pos.set(0,0,-15),Z.tg.set((Math.random()-.5)*4,0,-6.2),Z.pet&&Z.pet.g.position.set(-.8,1.5,-15),Wu=Lt,Et.snap=1,Et.ty=0,Et.tl.set(0,1,-9),!n&&(ci({pad:0,x:0,z:-15,tx:+Z.tg.x.toFixed(2),tz:-6.2}),Kp(),Ut.pop())}}function Rw(n){Lt>(Ht.ct||0)&&(Ht.ct=Lt+1,t0());for(let t of Ft.values()){if(!t.guest||t.busy||Te===t.id)continue;if(t.follow&&Lt>t.follow&&(t.follow=0),t.follow){let i=t.pos.x-Z.pos.x,s=t.pos.z-Z.pos.z,r=Math.hypot(i,s)||1;r>1.7&&(t.tg.set(Z.pos.x+i/r*1.4,0,Z.pos.z+s/r*1.4),Ht.room.fix(t.tg));continue}if(Lt<t.nx)continue;t.nx=Lt+4+Math.random()*5,t.faceTo=null;let e=Math.random();if(e<.2)t.mini.emote(ar(["wave","jump","dance","spin"]));else if(e<.38){let i=ar(Ht.room.items)||null;Ya(t,{t:i?ar([`איזה יופי ה${Ge[i.it[0]].n} שלך!`,`וואו, יש פה ${Ge[i.it[0]].n}!`,"איזה כיף לבקר פה!"]):"איזה בית גדול!"})}else t.tg.set((Math.random()-.5)*Ht.room.W,0,(Math.random()-.5)*Ht.room.D),Ht.room.fix(t.tg)}}async function vx(n){if(ne||Oe)return;if(!n.bot&&(n.r.b||n.r.pad>=20)){ze(`<p class="sm">${Ae(n.r.n)} באמצע משהו. עוד רגע אפשר להזמין שוב.</p>`);return}let t=n.id;if(Ve(),Ht||await tf(It,al(ft.room),1),!Ht||!Ht.own)return;let e=Ft.get(t);if(e){if(e.bot){e.guest=1,e.goal=null,e.follow=0;let i=Ht.room.fix({x:Ht.room.W/2-.8,z:1.2});e.pos.set(i.x,0,i.z),e.tg.set(0,0,.8),Ht.room.fix(e.tg),e.nx=Lt+4,setTimeout(()=>{e.guest&&Ya(e,{t:ar(["תודה שהזמנת אותי! איזה בית יפה!","וואו, זה החדר שלך? מהמם!"]),r:[24,30,14]},It)},1300);return}kt&&kt.set(`inv/${t}/${It}`,{g:"R"+It,t:"visit",n:ft.name,a:0}).then(()=>ze(`<p class="sm">ההזמנה נשלחה אל ${Ae(e.r.n)} 💌</p>`)).catch(()=>{})}}function Iw(){let n=[...Ft.values()].filter(e=>!e.me&&!Ui.has(e.id)&&!e.guest&&e.r.pad!==30),t=Zr(`<div class="hd"><div><h2>את מי להזמין הביתה?</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="opts">${n.length?n.map(e=>`<div class="bl"><img src="${Yi(e.r.l)}" alt=""><b>${Ae(e.r.n)}</b><button class="btn mint" data-hi="${e.id}">להזמין</button></div>`).join(""):'<p class="sm">כולם כבר פה!</p>'}</div>`,"talk");yi("[data-hi]",t).forEach(e=>e.onclick=()=>{let i=Ft.get(e.dataset.hi);i&&vx(i)})}function Pw(n,t){kt.remove(`inv/${It}/${n}`);let e=Ft.get(n),i=()=>ci({s:{i:23,to:n,k:Math.random().toString(36).slice(2,7)}});if(ne||Oe||Ht&&!Ht.own)return i();Ut.msg(),In(`${t.n} רוצה לארח אותך בבית`),_t(".inv")?.remove();let s=ze(`${e?`<img src="${Yi(e.r.l)}" alt="">`:""}<div><b>${Ae(e?e.r.n:t.n)}</b><br>🏠 רוצה לארח אותך בבית!</div><button class="btn mint" data-y>באים!</button><button class="btn pale" data-n>לא עכשיו</button>`,0,"inv"),r=setTimeout(()=>s.remove(),25e3);_t("[data-n]",s).onclick=()=>{clearTimeout(r),s.remove(),i()},_t("[data-y]",s).onclick=async()=>{clearTimeout(r),s.remove(),Ve();let a=await kt.once("games/"+t.g).catch(()=>null);if(!a||!a.fc){ze('<p class="sm">הבית כבר נסגר. אולי בפעם הבאה!</p>');return}Ht&&Qa(),tf(n,Object.keys(a.fc).sort((o,l)=>o-l).map(o=>a.fc[o]).join(""))}}var Ns={},Wp=!1,Cl="",H_=0,yx=(n,t,e,i)=>e?`<button class="vp" data-vp="${i}">▶ הודעה קולית</button>`:t?Ae(t):`${us[n][0]} ${us[n][1]}`,Lw=[20,21,30,31,26,14];function ef(n,t,e,i,s,r){(Ns[n]??(Ns[n]=[])).push([t,e,i||"",s||"",r||null]),Ns[n]=Ns[n].slice(-12)}function e0(n,t){if(Ui.has(n.id))return;let e="";if(t.t){if(t.t==="·"||(e=n.bot&&t.own?t.t:ap(t.t).t,!e))return}else if(!us[t.i])return;t.to&&t.to!==It?n.bubble(-1,"💬 …"):n.bubble(t.i,e),t.to===It&&(ef(n.id,0,t.i,e,"",t.r),Ut.msg(),In(e||us[t.i][1]),Te===n.id?Li(n.id):ne||ze(`<img src="${Yi(n.r.l)}" alt=""><div><b>${Ae(n.r.n)}</b><br>${yx(t.i,e)}</div><button class="btn mint" data-t="${n.id}">לענות</button>`,7e3))}function Mx(n,t,e){let i={i:n,k:Math.random().toString(36).slice(2,7)};if(t&&(i.to=t),e&&(i.t=e),ci({s:i}),Z.bubble(n,e),Ut.pop(),In(e||us[n][1]),t){ef(t,1,n,e);let s=Ft.get(t);if(s&&s.bot){let r=e?op(e):n;if(r!=null&&ju(s,r,r!==35)){Ve(),s.faceTo=null,setTimeout(()=>{Ft.get(t)===s&&lx(s,26,It)},700);return}let a=Wn($u(s),e?-1:n,e||"",ft.name,cx(s));setTimeout(()=>{Ft.get(t)===s&&Ya(s,a,It)},900+Math.min(a.t.length*18,1100))}}}function bx(n,t){let e=t?op(t):n;if(e==null)return;if(!Ba[e]&&![14,35,36,37,38].includes(e)){let a=hr().filter(o=>o.bot&&!o.busy).sort((o,l)=>Math.hypot(o.pos.x-Z.pos.x,o.pos.z-Z.pos.z)-Math.hypot(l.pos.x-Z.pos.x,l.pos.z-Z.pos.z))[0];if(a&&Math.random()<.85){let o=Wn($u(a),e,"",ft.name,cx(a));setTimeout(()=>Ya(a,{t:o.t}),1100)}return}let i=hr().filter(a=>a.bot&&!a.busy),s=e===37?2:e===38?3:1,r=0;for(let a of i)if(r<s&&ju(a,e)){let o=500+r++*350;setTimeout(()=>lx(a,26),o)}}function Sx(){let n=_t("#tx");if(!n)return;let t=performance.now(),e=ap(n.value);if(e.why==="empty")return n.focus();if(t-H_<1200)return;if(e.why){Ut.lose();let s=e.why==="info"?"בלי מספרי טלפון, כתובות וקישורים. שומרים על עצמנו.":"אי אפשר לשלוח את זה. ננסה במילים נעימות?";_t(".wr").classList.remove("bad"),n.offsetWidth,_t(".wr").classList.add("bad"),_t(".wn").textContent=s,In(s);return}H_=t,Cl="",n.value="";let i=Te;Mx(-1,i,e.t),i?Te&&Li(i):(n.blur(),Ve(),bx(-1,e.t))}var or="play",$p=0;function Rl(n){let t=Ft.get(n);if(!t||ne||Oe)return;Te!==n&&(Cl=""),Te=n,or=(Ns[n]||[]).some(r=>!r[0])?"say":"play";let e=Z.pos.x-t.pos.x,i=Z.pos.z-t.pos.z,s=Math.hypot(e,i)||1;if(s>2||s<1.2){let r=Z.pos.x>=t.pos.x?1:-1;cr(t.pos.x+r*1.75,t.pos.z+.25)}t.bot&&(t.tg.copy(t.pos),t.nx=Lt+30),Ut.tap(),Li(n)}var Dw=n=>(El&&kt&&!n.bot?`<button class="btn hot mic" data-l="מחזיקים ומדברים אל ${Ae(n.r.n)}">🎙️ <span>מחזיקים ומדברים אל ${Ae(n.r.n)}</span></button>`:"")+(Wp||Mi?'<div class="field wr"><input id="tx" maxlength="60" autocomplete="off" enterkeyhint="send" placeholder="לכתוב משהו…" aria-label="לכתוב הודעה"><button class="btn mint" data-a="send">שליחה</button></div><p class="wn sm" role="status"></p>':""),W_=(n,t="")=>`<div class="say ${t}">${n.map(e=>`<button data-s="${e}"><i>${us[e][0]}</i>${us[e][1]}</button>`).join("")}</div>`;function Li(n){if(li)return void setTimeout(()=>{Te===n&&Li(n)},400);let t=Ft.get(n),e=document.activeElement?.id==="tx";_t(".sheet",Yt)?.remove(),_t(".dock")?.style.setProperty("display","none");let i=n?Ns[n]||[]:[],s=i.at(-1),r=document.createElement("div");r.className="sheet talk";let a=r_[tn],o=n&&or==="play"?`<div class="gl">${Tp[tn].map(c=>`<button data-g="${c}"><b>${Xn[c].icon}</b>${Xn[c].name}</button>`).join("")}</div>`:`${i.length?`<div class="log">${i.slice(-3).map(([c,h,u,f],d)=>`<p class="${c?"m":""}">${yx(h,u,f,Math.max(0,i.length-3)+d)}</p>`).join("")}</div>`:""}${n?Dw(t):""}${s&&!s[0]?W_(s[4]?s[4]:s[2]||s[3]?Lw:us[s[1]][2],"rep"):""}<div class="tabs">${a.map((c,h)=>`<button data-c="${h}" class="${h===$p?"on":""}">${c[0]}</button>`).join("")}</div>${W_(a[$p][1])}`;r.innerHTML=(n?`<div class="hd"><img src="${Yi(t.r.l)}" alt=""><div><h2>${Ae(t.r.n)}</h2>${t.r.pt?`<p class="sm">${il[t.r.pt]} ${Ae(t.r.pn||pu[t.r.pt])}</p>`:""}</div>${t.bot?"":'<button class="x" data-a="hide" aria-label="להסתיר את הממדון הזה">🙈</button>'}<button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="seg"><button data-seg="play" class="${or==="play"?"on":""}">🎮 לשחק</button><button data-seg="say" class="${or==="say"?"on":""}">💬 לדבר</button></div>${Sl(t)&&Ht?"":'<button class="btn mint hm" data-a="hask">🏠 להזמין אליי הביתה</button>'}`:'<div class="hd"><div><h2>להגיד לכולם</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div>')+`<div class="opts">${o}${!n&&Ni.length?`<button class="btn pale" data-a="blocked">🙈 חסומים (${Ni.length})</button>`:""}</div>`,Yt.append(r);let l=_t("#tx",r);l&&(l.value=Cl,l.oninput=()=>{Cl=l.value,_t(".wn",r).textContent=""},l.onkeydown=c=>{c.key==="Enter"&&(c.preventDefault(),Sx())},e&&l.focus())}function Zr(n,t=""){_t(".sheet",Yt)?.remove(),_t(".dock")?.style.setProperty("display","none");let e=document.createElement("div");return e.className="sheet "+t,e.innerHTML=n,Yt.append(e),e}function wx(){Ut.tap();let n=Ee,t=Zr(`<div class="hd"><div><h2>🙈 חסומים</h2></div><button class="x" data-x aria-label="סגירה">✕</button></div><div class="opts">${Ni.length?Ni.map(i=>`<div class="bl"><b>${Ae(i.n)}</b><button class="btn mint" data-d="${i.d}">להחזיר</button></div>`).join(""):'<p class="sm">אין אף אחד חסום.</p>'}</div>`),e=()=>{n==="home"?Ul():Ve()};_t("[data-x]",t).onclick=e,yi("[data-d]",t).forEach(i=>i.onclick=()=>{Z_(i.dataset.d),Ut.pop(),Wr(),wx()})}function Ve(){Te=null,Vr++,_t(".sheet",Yt)?.remove(),_t(".dock")?.style.removeProperty("display"),Ee==="world"&&Z&&(Z.faceTo=null)}var $_;function ze(n,t=4e3,e=""){_t(".toast:not(.inv)",Yt)?.remove();let i=document.createElement("div");return i.className="toast "+e,i.innerHTML=n,Yt.append(i),t&&(clearTimeout($_),$_=setTimeout(()=>i.remove(),t)),i}function n0(){let n={},t=new Set;return{set(e,i){let s=e.split("/"),r=n;for(let a of s.slice(0,-1))r=r[a]??(r[a]={});r[s.at(-1)]=i,setTimeout(()=>t.forEach(a=>a(n)))},on(e){return t.add(e),setTimeout(()=>e(n)),()=>t.delete(e)}}}function Tx(n){let t=kt;return{set:(e,i)=>t.set(`games/${n}/${e}`,i).catch(()=>{}),on:e=>t.val(`games/${n}`,e)}}function Bl(n,t,e){if(ne||n!=="odd"&&t.length<2)return;let i=t.map(l=>l.id),s=t.every(l=>l.me||l.bot),r="g"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);Ve();let a={t:n,pl:i,nm:t.map(l=>l.r.n),fc:t.map(l=>l.r.l),st:s||e?"play":"wait",c:Date.now()};for(let l of t)l.bot&&(l.busy=1);if(s){let l=n0();if(Xu(r,l,a,t),!e){let c=t[1];Z.tg.copy(Z.pos),Math.hypot(c.pos.x-Z.pos.x,c.pos.z-Z.pos.z)>2.4&&c.tg.set(Z.pos.x+1.75,0,Z.pos.z)}for(let c in a)l.set(c,a[c]);return}let o=Tx(r);kt.set("games/"+r,a).then(()=>{}).catch(()=>{}),Xu(r,o,a,t);for(let l of t)!l.me&&!l.bot&&kt.set(`inv/${l.id}/${It}`,{g:r,t:n,n:ft.name,a:e?1:0}).catch(()=>{});if(!e){let l=t[1];Ax(`<div class="hd"><img src="${Yi(l.r.l)}" alt=""><div><h2>מחכים לתשובה של ${Ae(l.r.n)}</h2><p class="sm">${Xn[n].icon} ${Xn[n].name}</p></div></div><button class="btn pale" data-a="cancel">ביטול</button>`),ne.to=setTimeout(()=>{ne&&ne.st==="wait"&&(ze(`<p class="sm">${Ae(l.r.n)} עוד לא כאן. אפשר להזמין מישהו אחר.</p>`),lr(!0))},25e3)}}function Nw(n,t){if(t&&t.t==="visit"&&t.g&&!Ui.has(n))return Pw(n,t);if(!t||!t.g||!Xn[t.t]||Ui.has(n)){kt.remove(`inv/${It}/${n}`);return}let e=Ft.get(n);kt.remove(`inv/${It}/${n}`);let i=Tx(t.g);if(ne||Oe){i.set("st","busy");return}if(t.a){Ve(),Xu(t.g,i,null,[]);return}Ut.msg(),In(`${t.n} רוצה לשחק איתך ${Xn[t.t].name}`),_t(".inv")?.remove();let s=ze(`${e?`<img src="${Yi(e.r.l)}" alt="">`:""}<div><b>${Ae(e?e.r.n:t.n)}</b><br>${Xn[t.t].icon} ${Xn[t.t].name}?</div><button class="btn mint" data-y>כן!</button><button class="btn pale" data-n>לא</button>`,0,"inv"),r=()=>{clearTimeout(a),o(),s.remove()},a=setTimeout(r,24e3),o=i.on(l=>{(l===null||l&&(l.left||l.st==="no"))&&r()});_t("[data-y]",s).onclick=()=>{r(),Ve();let l=Ft.get(n);l&&(Z.tg.set(l.pos.x+(Z.pos.x>=l.pos.x?1.75:-1.75),0,l.pos.z),Xa(1)),i.set("st","play"),Xu(t.g,i,null,[])},_t("[data-n]",s).onclick=()=>{r(),i.set("st","no")}}function Xu(n,t,e){ne={gid:n,store:t,g:0,sts:{},pl:e?e.pl:[],st:e?e.st:"",t0:Lt},ci({b:1,pad:Ht?30:0}),Z.r.b=1,ne.off=t.on(i=>Uw(i))}function Uw(n){let t=ne;if(!t)return;if(!n||!n.pl){t.seen&&lr();return}t.seen=1,t.d=n;let e=t.st;if(t.st=n.st,t.pl=Object.values(n.pl),t.me=t.pl.indexOf(It),t.me<0)return lr();if(n.st==="no"||n.st==="busy")return ze(`<p class="sm">${Ae(n.nm[1-t.me])} ${n.st==="busy"?"באמצע משחק אחר":"לא כרגע"}. אפשר לנסות שוב אחר כך.</p>`),lr();if(n.st==="play"){if(!t.on){t.on=1,clearTimeout(t.to),kt&&t.pl.some(i=>i[0]==="u"&&i!==It)&&kt.disc(`games/${t.gid}/left/${t.me}`,1);for(let i of t.pl){let s=Ft.get(i);s?.bot&&(s.busy=1,s.goal=null,s.follow=0)}Fw(t),Ut.pop(),In(Xn[n.t].name+". "+Xn[n.t].how),t.names=Object.values(n.nm).map((i,s)=>s===t.me?"אני":i),t.fc=Object.values(n.fc).map(Yi);for(let i of t.pl)if(i!==It){let s=Ft.get(i)?.r.n;s&&!ft.friends.includes(i[0]==="z"?"":s)&&i[0]!=="z"&&(ft.friends.push(s),Ri())}}Ex()}}function Fw(n){let t=n.pl.length,e=Ht?null:pn.find(i=>Al(Z,i));e&&(n.spot=e,n.pl.forEach((i,s)=>{let r=Ft.get(i);if(!(!r||!(r.me||r.bot)))if(t>2){let a=(s-(t-1)/2)*(t>3?.78:.95);r.tg.set(e.x+Math.sin(a)*1.9,0,e.z-Math.cos(a)*1.5+.5)}else r.tg.set(e.x+(s?.9:-.9),0,e.z)}),Xa(1))}function Ow(n){let t=n.d,e=n.g;return{me:n.me,kid:tn==="hadar",n:n.pl.length,g:e,seed:t.c%1e9+e*131,names:n.names.map(Ae),faces:n.fc,left:t.left||{},mv:i=>{let s={},r=t.mv?.[e+"_"+i];for(let a in r||{})r[a]!=null&&(s[a]=r[a]);return s},send:(i,s)=>n.store.set(`mv/${e}_${i}/${n.me}`,s),draw:()=>{ne===n&&Ex()}}}function Ax(n){_t(".sheet",Yt)?.remove(),_t(".dock")?.style.setProperty("display","none");let t=document.createElement("div");return t.className="sheet play",t.innerHTML=n,Yt.append(t),t}function Ex(){var v,w;let n=ne,t=n.d,e=Xn[t.t];for(;t.again&&t.again[n.g]&&n.pl.every((b,E)=>t.again[n.g][E]);)n.g++,n.ov=0;let i=Ow(n),s=(v=n.sts)[w=n.g]??(v[w]={}),r=n.pl.map((b,E)=>E).filter(b=>b!==n.me&&i.left[b]),a=e.view(i,s),o=a.over!==void 0,l=n.pl.length===2,c=r.length&&(l||n.pl.length-r.length<2),h=a.score,u=a.msg||"";if(o){let b=a.over,E=Array.isArray(b)?b.includes(n.me):b===n.me;if(u=b===-1?"תיקו! שניכם אלופים":Array.isArray(b)?E?"נשארת בפנים! ניצחון! 🎉":`הניצחון של ${b.map(y=>i.names[y]).join(" ושל ")}!`:E?"ניצחת! 🎉":`הניצחון של ${i.names[b]}!`,!n.ov){n.ov=1,E||b===-1?(Ut.win(),Il(),ur("dance")):Ut.lose();for(let y of n.pl){let x=Ft.get(y);x&&x.bot&&x.mini.emote((Array.isArray(b)?b.includes(n.pl.indexOf(y)):b===n.pl.indexOf(y))?"dance":"sad")}In(u.replace("🎉",""))}}else c&&(u=`${i.names[r[0]]} כבר לא כאן. המשחק נגמר`);let f=t.t==="chess"&&l&&_w(n.pl)||n.tm;f&&(n.tm=1),f&&!n.tr&&(o||c)&&(n.tr=1,fx(n.pl,o?a.over:1-r[0],i)),f&&a.over===-1&&(u=`תיקו! לפי הכלים שנשארו, ${xp(i)===n.me?"עולים שלב! 🎉":i.names[1-n.me]+" בשלב הבא"}`),a.pop&&n.pk!==n.g+"."+s.seen&&(n.pk=n.g+"."+s.seen,Ut.pt(),ur("jump"));let d=t.again?.[n.g]?.[n.me],m=`<div class="hd"><div><h2>${e.icon} ${e.group?`מ־${n.pl.length} יוצא 1`:e.name}</h2></div><button class="x" data-a="quit" aria-label="יציאה מהמשחק">✕</button></div>${l?`<div class="sc">${[n.me,1-n.me].map(b=>`<div class="${a.turn===b?"t":""}"><img src="${n.fc[b]}" alt=""><span>${i.names[b]}</span>${h?`<u>${h[b]}</u>`:""}</div>`).join("")}</div>`:""}<p class="msg">${u}</p>${a.html}${o||c?`<div class="endr">${c||f?"":d?'<p class="msg">מחכים לתשובה…</p>':'<button class="btn mint" data-a="again">עוד פעם!</button>'}<button class="btn pale" data-a="quit">לפגוש עוד ממדונים</button></div>`:""}`,g=_t(".sheet.play",Yt);if((!g||!n.sh)&&(g=Ax(""),n.sh=1),g._h!==m){let b=g.scrollTop;g._h=m,g.innerHTML=m,g.scrollTop=b}yi("[data-v]",g).forEach(b=>b.onclick=()=>{Ut.tap(),yi("[data-v]",g).forEach(E=>{E.onclick=null}),i.send(a.key,a.val?a.val(+b.dataset.v):+b.dataset.v)});let p=_t("[data-fast]",g);p&&(p.onpointerdown=b=>{b.preventDefault(),p.onpointerdown=null,a.fast()}),a.bind?.(g);let _=n.pl.findIndex((b,E)=>b[0]==="u"&&!i.left[E])===n.me;!o&&_?n.pl.forEach((b,E)=>{let y=Ft.get(b);if(!y||!y.bot||n["b"+E])return;let x=e.bot(i,E);x&&(n["b"+E]=1,setTimeout(()=>{n["b"+E]=0,ne===n&&n.store.set(`mv/${n.g}_${x[0]}/${E}`,x[1])},(x[2]||700)+Math.random()*700))}):o&&_&&n.pl.forEach((b,E)=>{Ft.get(b)?.bot&&d&&!t.again[n.g][E]&&n.store.set(`again/${n.g}/${E}`,1)})}function lr(n){let t=ne;if(t){t.tm&&!t.tr&&n&&t.d&&t.d.st==="play"&&(t.tr=1,fx(t.pl,1-t.me,null)),ne=null,clearTimeout(t.to),t.off&&t.off();for(let e of Object.values(t.sts))clearTimeout(e.tm),clearTimeout(e.a),clearTimeout(e.z);for(let e of t.pl){let i=Ft.get(e);i&&(i.faceTo=null,i.bot&&(i.busy=0,i.nx=Lt+1+Math.random()*3))}if(kt&&t.pl.some(e=>e[0]==="u"&&e!==It)){let e=t.gid,i=t.d?.left||{};kt.undisc(`games/${e}/left/${t.me}`),t.pl.every((s,r)=>r===t.me||i[r]||s[0]==="z")||t.st==="no"||t.st==="busy"?kt.remove("games/"+e):t.me>=0&&t.me!=null?kt.set(`games/${e}/left/${t.me}`,1).catch(()=>{}):kt.remove("games/"+e)}if(Ee==="world"){ci({b:0,pad:Ht?30:0}),Ve();let e=Ht?null:pn.find(i=>Al(Z,i));if(e){let i=-e.x,s=2.5-e.z,r=Math.hypot(i,s)||1;cr(e.x+i/r*(e.r+1.1),e.z+s/r*(e.r+1.1))}}}}function ur(n){Z.mini.emote(n),ci({e:{i:n,k:Math.random().toString(36).slice(2,6)}})}function Il(){if(!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let n=0;n<46;n++){let t=document.createElement("i");t.className="conf",t.style.cssText=`left:${wn/2}px;top:${sn*.38}px;background:${on[n%11]}`,document.body.append(t);let e=Math.random()*6.3,i=120+Math.random()*260;t.animate([{transform:"none",opacity:1},{transform:`translate(${Math.cos(e)*i}px,${Math.sin(e)*i-120}px) rotate(${i}deg)`,opacity:1,offset:.45,easing:"ease-in"},{transform:`translate(${Math.cos(e)*i*1.25}px,${sn*.7}px) rotate(${i*4}deg)`,opacity:0}],{duration:1500+Math.random()*700,easing:"ease-out"}).onfinish=()=>t.remove()}}var $r=new zo,Bw=new Jn(new D(0,1,0),0),Za=new gt;function Pl(n,t){Za.set(n/wn*2-1,1-t/sn*2),$r.setFromCamera(Za,Rn);let e=new D;return $r.ray.intersectPlane(Bw,e)}function q_(n,t){let e=null,i=1e9;for(let s of hr())for(let[r,a]of[[.35,.5],[1,.6],[1.5,.45]]){Yn.set(s.pos.x,s.pos.y+r+s.mini.in.position.y,s.pos.z);let o=Rn.position.distanceTo(Yn);Yn.project(Rn);let l=(Yn.x+1)/2*wn,c=(1-Yn.y)/2*sn,h=Math.max(a*sn/(2*Math.tan(Rn.fov*Math.PI/360)*o),24);Math.hypot(l-n,c-t)<h&&o-.5<i&&(i=o,e=s)}return e}var Ll=_t("#c"),Us=new Map,bl=0;Ll.addEventListener("pointerdown",n=>{if(document.activeElement?.blur?.(),Ll.setPointerCapture?.(n.pointerId),Us.set(n.pointerId,[n.clientX,n.clientY]),Us.size===2){let[i,s]=[...Us.values()];bl=Math.hypot(i[0]-s[0],i[1]-s[1]),Pi=null;return}if(Ne)return bw(n);if(Ee==="home"){if(Fs.length)return;if(q_(n.clientX,n.clientY))Z.mini.emote(["jump","wave","dance","spin"][Math.random()*4|0]),Ut.pop();else if(!_t(".sheet",Yt)){V_(ve,n.clientX,n.clientY);let i=Pl(n.clientX,n.clientY);i&&(Z.faceTo=null,Z.tg.copy(ve.fix(new D(i.x,0,i.z))))}return}if(Ee!=="world"||ne)return;_t(".ems",Yt)&&(_t(".ems",Yt).hidden=!0);let t=Oe?null:q_(n.clientX,n.clientY);if(t&&t!==Z)return Rl(t.id);if((Te||_t(".talk"))&&Ve(),t===Z){ur("jump"),Ut.pop();return}Ht&&V_(Ht.room,n.clientX,n.clientY),Pi={x:n.clientX,y:n.clientY,t:Lt};let e=Pl(n.clientX,n.clientY);e&&cr(e.x,e.z),setTimeout(()=>{Pi&&(Pi.move=1)},220)});Ll.addEventListener("pointermove",n=>{if(Us.has(n.pointerId)){if(Ne&&Us.size===1)return Sw(n);if(Us.set(n.pointerId,[n.clientX,n.clientY]),Us.size===2){let[t,e]=[...Us.values()],i=Math.hypot(t[0]-e[0],t[1]-e[1]);bl&&(Et.zoom=Math.min(1.7,Math.max(.6,(Et.zoom||1)*bl/i))),bl=i}else Pi&&(Pi.x=n.clientX,Pi.y=n.clientY)}});for(let n of["pointerup","pointercancel"])Ll.addEventListener(n,t=>{Us.delete(t.pointerId),Pi=null,bl=0,Ne&&ww()});Ll.addEventListener("wheel",n=>{Et.zoom=Math.min(1.7,Math.max(.6,(Et.zoom||1)*(1+Math.sign(n.deltaY)*.08)))},{passive:!0});document.addEventListener("gesturestart",n=>n.preventDefault());Yt.addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset;if(e.k!==void 0)return void Bp(e.k);if(Ne){if(e.e)return yw(t);if(e.f!==void 0)return Ut.tap(),Mw(e.f,+e.i)}if(e.tab)return Os=e.tab,Ut.tap(),_t(".design").dataset.tab=Os,yi(".design .tabs button").forEach(i=>i.classList.toggle("on",i===t)),t.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),Br();if(e.f!==void 0){let i=+e.i;Ut.tap(),e.f==="petc"?(ft.pet.c=i,_l(),Ri()):e.f==="phc"?(ft.pet.hc=i,_l(),Ri()):(ft.look[e.f]=i,e.f==="t"&&i&&[5,6].includes(i)&&ft.look.h!==8&&(ft.look.h=0),e.f==="r"&&i&&ft.look.h&&![5,6,8].includes(ft.look.h)&&(ft.look.h=0),e.f==="h"&&i&&i!==8&&[5,6].includes(ft.look.t)&&(ft.look.t=0),P_(),/c$/.test(e.f)||Z.mini.emote("jump")),(!/c$/.test(e.f)||e.f==="c"||Os==="pet"||La[Os])&&Br(1);return}if(e.ph!==void 0)return ft.pet.h=+e.ph,ft.pet.hc===void 0&&(ft.pet.hc=11),Ri(),_l(),Ut.pop(),Br(1);if(e.pet!==void 0)return ft.pet.t=+e.pet,ft.pet.w=1,Ri(),_l(),Ut.pop(),Br(1);if(e.em)return Ut.pop(),ur(e.em);if(e.t)return _t(".toast",Yt)?.remove(),Rl(e.t);if(e.s!==void 0){let i=Te;return Mx(+e.s,i),i?Te?Li(i):0:(Ve(),bx(+e.s))}if(e.c!==void 0)return $p=+e.c,Ut.tap(),Li(Te);if(e.seg)return or=e.seg,Ut.tap(),Li(Te);if(e.p)return hx(+e.p);if(e.vp!==void 0){let i=(Ns[Te]||[])[+e.vp];i&&i[3]&&Vp(i[3]);return}if(e.g){let i=Ft.get(Te);if(i){if(i.r.b||i.busy||i.r.pad>=20&&i.r.pad<30){ze(`<p class="sm">${Ae(i.r.n)} באמצע משחק. עוד רגע אפשר לנסות שוב.</p>`);return}Bl(e.g,[Z,i])}return}switch(e.a){case"snd":ft.snd=ft.snd?0:1,Ri(),t.textContent=ft.snd?"🔊":"🔇",ft.snd||window.speechSynthesis?.cancel();break;case"enter":L_();break;case"design":Ut.tap(),Tl("b");break;case"pet":Ut.tap(),Tl("pet");break;case"room":Ut.tap(),_x();break;case"host":L_(1);break;case"hinv":Ut.tap(),Iw();break;case"hout":Qa();break;case"hask":{let i=Ft.get(Te);i&&vx(i)}break;case"dice":{let i=du();ft.look=i,P_(),Z.mini.emote("spin"),Ut.pop(),Br(1);break}case"petgo":ft.pet.w=ft.pet.w?0:1,Ri(),Ut.tap(),Br(1);break;case"done":if(ft.name=Su(_t("#nm").value),!ft.name){_t(".field").classList.remove("bad"),t.offsetWidth,_t(".field").classList.add("bad"),_t("#nm").focus(),In("איך קוראים לך?");break}Ri(),Ut.win(),Vr++,Z.mini.emote("dance"),Z.lb.firstChild.textContent=ft.name,Ul();break;case"home":Ju();break;case"close":Cl="",Ve();break;case"send":Sx();break;case"ems":{let i=_t(".ems",Yt);i.hidden=!i.hidden,Ut.tap();break}case"games":rw();break;case"pout":Qu();break;case"tour":Ut.tap(),ku();break;case"tjoin":dw();break;case"tout":pw();break;case"tbot":mw();break;case"tgo":gw();break;case"tnew":fw();break;case"pnew":Ve(),ux();break;case"mic":break;case"sayall":Ut.tap(),Te=null,or="say",Li(null);break;case"hide":{let i=Ft.get(Te);if(i){Ut.tap();let s=i.id,r=i.r.n,a=Zr(`<div class="hd"><img src="${Yi(i.r.l)}" alt=""><div><h2>לחסום את ${Ae(r)}?</h2></div></div><p class="sm">לא נראה ולא נשמע יותר את ${Ae(r)}, ולא נקבל הודעות והזמנות. אפשר לבטל מתי שרוצים.</p><div class="endr"><button class="btn mint" data-no>לא, חזרה</button><button class="btn hot" data-yes>🙈 לחסום</button></div>`);In("לחסום את "+r+"?"),_t("[data-no]",a).onclick=()=>{Ve(),Rl(s)},_t("[data-yes]",a).onclick=()=>{Z2(s,r),Ve(),Wr();let o=ze(`<p class="sm">חסמת את ${Ae(r)}.</p><button class="btn pale" data-un>ביטול</button>`,8e3);_t("[data-un]",o).onclick=()=>{Z_(s.slice(0,9)),o.remove(),Wr()}}}break}case"blocked":wx();break;case"cancel":case"quit":lr(!0);break;case"again":ne&&(Ut.tap(),ne.store.set(`again/${ne.g}/${ne.me}`,1));break}});if(window.visualViewport){let n=()=>{let t=visualViewport,e=Math.max(0,innerHeight-t.height-t.offsetTop),i=e>90;Yt.style.bottom=i?e+"px":"",Yt.style.top=i?t.offsetTop+"px":"",document.body.classList.toggle("kb",i)};visualViewport.addEventListener("resize",n),visualViewport.addEventListener("scroll",n)}document.addEventListener("visibilitychange",()=>{if(Fp=performance.now(),!document.hidden&&Ee==="world")for(let n of Ft.values())n.bot||(n.pos.set(n.tg.x,n.pos.y,n.tg.z),n.walk=0)});window.__M={PADS:pn,V:Cp,CH:sp,enterHouse:tf,leaveHouse:Qa,roomUI:_x,encRoom:al,decRoom:vu,doorOf:j_,get house(){return Ht},get home(){return ve},get ed(){return Ne},startParty:hx,endParty:Qu,voiceIn:mx,logs:Ns,get s(){return{party:Oe,tour:me,tourOver:Ol,canVoice:El,AC:vi,mode:Ee,practice:Mi,ents:Ft,me:Z,play:ne,talk:Te,C:Et,slow:Ou,info:gs.info.render,hidden:Ui}},begin:Bl,openTalk:Rl,go:cr,startWorld:Qp,startNet:ix,ST:ft,goHome:Ju,cam:Rn};requestAnimationFrame(K_);!Di&&!Dl?(Zu(),In(tn==="h3"?"מה הקוד?":"מה הקוד של הגן?")):(Jp(!ft.name),ft.name||In("בואו נעצב ממדון!"));})();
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
