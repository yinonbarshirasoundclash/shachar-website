(()=>{var Qd=0,wh=1,Kd=2;var Cs=1,tf=2,vr=3,is=0,xn=1,bn=2,Is=0,yr=1,Th=2,Ah=3,Eh=4,ef=5;var Ps=100,nf=101,sf=102,rf=103,af=104,of=200,lf=201,cf=202,hf=203,Rh=204,Ch=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,_f=212,xf=213,vf=214,Lo=0,Do=1,No=2,ar=3,Uo=4,Fo=5,Oo=6,Bo=7,Ih=0,yf=1,Mf=2,pi=0,Ph=1,Lh=2,Dh=3,Nh=4,Uh=5,Fh=6,Mr=7;var Oh=300,Di=301,ss=302,wa=303,Ta=304,zo=1e3,li=1001,ko=1002,Fe=1003,gl=1004;var Bh=1005;var mn=1006,Sf=1007;var Ls=1008;var wn=1009,zh=1010,kh=1011,Sr=1012,_l=1013,Kn=1014,Gn=1015,ti=1016,xl=1017,vl=1018,Ds=1020,Gh=35902,Vh=35899,Hh=1021,Wh=1022,ei=1023,hi=1026,mi=1027,Xh=1028,yl=1029,rs=1030,Ml=1031;var Sl=1033,Aa=33776,Ea=33777,Ra=33778,Ca=33779,bl=35840,wl=35841,Tl=35842,Al=35843,El=36196,Rl=37492,Cl=37496,Il=37488,Pl=37489,Ia=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,kl=37815,Gl=37816,Vl=37817,Hl=37818,Wl=37819,Xl=37820,$l=37821,ql=36492,Yl=36494,Zl=36495,Jl=36283,jl=36284,Pa=36285,Ql=36286;var Zr=2300,Go=2301,Io=2302,uh=2303,dh=2400,fh=2401,ph=2402;var bf=3200;var Kl=0,wf=1,Ni="",an="srgb",Jr="srgb-linear",jr="linear",be="srgb";var Po=7680;var Tf=519,Af=512,Ef=513,Rf=514,$h=515,Cf=516,If=517,qh=518,Yh=519,Pf=35044;var Zh="300 es",kn=2e3,or=2001;function jm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Qm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qm.Float16Array=Float16Array);function Km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=Qr("canvas");return i.style.display="block",i}var gd={},lr=null;function Jh(...i){let t="THREE."+i.shift();lr?lr("log",t,...i):console.log(t,...i)}function Df(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=Df(i);let t="THREE."+i.shift();if(lr)lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=Df(i);let t="THREE."+i.shift();if(lr)lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ci(...i){let t=i.join(" ");t in gd||(gd[t]=!0,Ht(...i))}function Nf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uf={[Lo]:Lo,[No]:Oo,[Uo]:Uo,[ar]:Fo,[Do]:Do,[Oo]:No,[Bo]:Bo,[Fo]:ar},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bc=Math.PI/180,Vo=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function t0(i,t){return(i%t+t)%t}function zc(i,t,e){return(1-e)*i+e*t}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function e0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function n0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var iu=class iu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};iu.prototype.isVector2=!0;var at=iu,tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*_;p<0&&(u=-u,d=-d,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+_*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},su=class su{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};su.prototype.isVector3=!0;var L=su,kc=new L,_d=new tn,ru=class ru{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],M=s[4],S=s[7],A=s[2],y=s[5],x=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*p+o*M+l*y,r[6]=a*m+o*S+l*x,r[1]=c*_+h*v+f*A,r[4]=c*p+h*M+f*y,r[7]=c*m+h*S+f*x,r[2]=u*_+d*v+g*A,r[5]=u*p+d*M+g*y,r[8]=u*m+d*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ru.prototype.isMatrix3=!0;var Xt=ru,Gc=new Xt,xd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:be,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var he=i0();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,Ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=Qr("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},s0=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vc(s[a].image)):r.push(Vc(s[a]))}else r=Vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var r0=0,Hc=new L,gn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=mn,a=Ls,o=ei,l=wn,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=br(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zo:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zo:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Oh;gn.DEFAULT_ANISOTROPY=1;var au=class au{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(d+1)/2,A=(m+1)/2,y=(h+u)/4,x=(f+_)/4,b=(g+p)/4;return M>S&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=y/n,r=x/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};au.prototype.isVector4=!0;var Ce=au,Wo=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ml=class ml{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,p)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a0,t,o0)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Xi.crossVectors(n,An),Xi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Xi.crossVectors(n,An)),Xi.normalize(),to.crossVectors(An,Xi),s[0]=Xi.x,s[4]=to.x,s[8]=An.x,s[1]=Xi.y,s[5]=to.y,s[9]=An.y,s[2]=Xi.z,s[6]=to.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],M=n[7],S=n[11],A=n[15],y=s[0],x=s[4],b=s[8],I=s[12],C=s[1],D=s[5],O=s[9],F=s[13],B=s[2],H=s[6],q=s[10],V=s[14],K=s[3],X=s[7],tt=s[11],ft=s[15];return r[0]=a*y+o*C+l*B+c*K,r[4]=a*x+o*D+l*H+c*X,r[8]=a*b+o*O+l*q+c*tt,r[12]=a*I+o*F+l*V+c*ft,r[1]=h*y+f*C+u*B+d*K,r[5]=h*x+f*D+u*H+d*X,r[9]=h*b+f*O+u*q+d*tt,r[13]=h*I+f*F+u*V+d*ft,r[2]=g*y+_*C+p*B+m*K,r[6]=g*x+_*D+p*H+m*X,r[10]=g*b+_*O+p*q+m*tt,r[14]=g*I+_*F+p*V+m*ft,r[3]=v*y+M*C+S*B+A*K,r[7]=v*x+M*D+S*H+A*X,r[11]=v*b+M*O+S*q+A*tt,r[15]=v*I+M*F+S*V+A*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15],v=l*d-c*u,M=o*d-c*f,S=o*u-l*f,A=a*d-c*h,y=a*u-l*h,x=a*f-o*h;return e*(_*v-p*M+m*S)-n*(g*v-p*A+m*y)+s*(g*M-_*A+m*x)-r*(g*S-_*y+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=e*o-n*a,M=e*l-s*a,S=e*c-r*a,A=n*l-s*o,y=n*c-r*o,x=s*c-r*l,b=h*_-f*g,I=h*p-u*g,C=h*m-d*g,D=f*p-u*_,O=f*m-d*_,F=u*m-d*p,B=v*F-M*O+S*D+A*C-y*I+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*F-l*O+c*D)*H,t[1]=(s*O-n*F-r*D)*H,t[2]=(_*x-p*y+m*A)*H,t[3]=(u*y-f*x-d*A)*H,t[4]=(l*C-a*F-c*I)*H,t[5]=(e*F-s*C+r*I)*H,t[6]=(p*S-g*x-m*M)*H,t[7]=(h*x-u*S+d*M)*H,t[8]=(a*O-o*C+c*b)*H,t[9]=(n*C-e*O-r*b)*H,t[10]=(g*y-_*S+m*v)*H,t[11]=(f*S-h*y-d*v)*H,t[12]=(o*I-a*D-l*b)*H,t[13]=(e*D-n*I+s*b)*H,t[14]=(_*M-g*A-p*v)*H,t[15]=(h*A-f*M+u*v)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,_=a*h,p=a*f,m=o*f,v=l*c,M=l*h,S=l*f,A=n.x,y=n.y,x=n.z;return s[0]=(1-(_+m))*A,s[1]=(d+S)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(d-S)*y,s[5]=(1-(u+m))*y,s[6]=(p+v)*y,s[7]=0,s[8]=(g+M)*x,s[9]=(p-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,f=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===kn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===or)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===kn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===or)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ml.prototype.isMatrix4=!0;var me=ml,qs=new L,qn=new me,a0=new L(0,0,0),o0=new L(1,1,1),Xi=new L,to=new L,An=new L,yd=new me,Md=new tn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Md.setFromEuler(this),this.setFromQuaternion(Md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l0=0,Sd=new L,Ys=new tn,Ti=new me,eo=new L,Vr=new L,c0=new L,h0=new tn,bd=new L(1,0,0),wd=new L(0,1,0),Td=new L(0,0,1),Ad={type:"added"},u0={type:"removed"},Zs={type:"childadded",child:null},Wc={type:"childremoved",child:null},Xc=!0,$c=!0,_n=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new In,n=new tn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Xt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Xc,this.matrixWorldAutoUpdate=$c,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(bd,t)}rotateY(t){return this.rotateOnAxis(wd,t)}rotateZ(t){return this.rotateOnAxis(Td,t)}translateOnAxis(t,e){return Sd.copy(t).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bd,t)}translateY(t){return this.translateOnAxis(wd,t)}translateZ(t){return this.translateOnAxis(Td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Vr,eo,this.up):Ti.lookAt(eo,Vr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ad),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u0),Wc.child=t,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ad),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,h0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c=t}};_n.DEFAULT_UP=new L(0,1,0);var pn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},d0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ms={h:0,s:0,l:0};function qc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=t0(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qc(a,r,t+1/3),this.g=qc(a,r,t),this.b=qc(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return he.workingToColorSpace(rn.copy(this),t),Math.round(ae(rn.r*255,0,255))*65536+Math.round(ae(rn.g*255,0,255))*256+Math.round(ae(rn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=an){he.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(ms),Yn.s===0&&(Yn.h=ms.h),ms.s===0&&(ms.h=Yn.h);let n=zc(Yn.h,ms.h,e),s=zc(Yn.s,ms.s,e),r=zc(Yn.l,ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new qt;qt.NAMES=Ff;var ta=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zi=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new L,Ai=new L,Yc=new L,Ei=new L,Js=new L,js=new L,Ed=new L,Zc=new L,Jc=new L,jc=new L,Qc=new Ce,Kc=new Ce,th=new Ce,ea=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),Ai.subVectors(n,e),Yc.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Ai),l=Zn.dot(Yc),c=Ai.dot(Ai),h=Ai.dot(Yc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qc.setScalar(0),Kc.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,n),th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(Kc,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),Ai.subVectors(t,e),Zn.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Zn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,n),js.subVectors(r,n),Zc.subVectors(t,n);let l=Js.dot(Zc),c=js.dot(Zc);if(l<=0&&c<=0)return e.copy(n);Jc.subVectors(t,s);let h=Js.dot(Jc),f=js.dot(Jc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Js,a);jc.subVectors(t,r);let d=Js.dot(jc),g=js.dot(jc);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(js,o);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Ed.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Ed,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(Js,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ji=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),io.subVectors(this.max,Hr),Qs.subVectors(t.a,Hr),Ks.subVectors(t.b,Hr),tr.subVectors(t.c,Hr),!eh(f0,Qs,Ks,tr,io)))return!1;$i.subVectors(Ks,Qs),qi.subVectors(tr,Ks),gs.subVectors(Qs,tr);let e=[0,-$i.z,$i.y,0,-qi.z,qi.y,0,-gs.z,gs.y,$i.z,0,-$i.x,qi.z,0,-qi.x,gs.z,0,-gs.x,-$i.y,$i.x,0,-qi.y,qi.x,0,-gs.y,gs.x,0];return eh(e,Qs,Ks,tr,io)?(so.crossVectors($i,qi),e=[so.x,so.y,so.z],eh(e,Qs,Ks,tr,io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,no=new Ji,Qs=new L,Ks=new L,tr=new L,$i=new L,qi=new L,gs=new L,Hr=new L,io=new L,so=new L,_s=new L,f0=[1,0,0,0,1,0,0,0,1];function eh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new L,ro=new at,p0=0,Ke=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):e0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):n0(t,this.array)}};var na=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ia=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},m0=new Ji,Wr=new L,nh=new L,Ms=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):m0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(nh)),this.expandByPoint(Wr.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},g0=0,zn=new me,ih=new _n,er=new L,En=new Ji,Xr=new Ji,ai=new L,ao=new L,oo=new L,Ne=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jm(t)?ia:na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,En.min),oo.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(En.min,Xr.min),oo.addVectors(En.max,Xr.max),En.expandByPoint(ao),En.expandByPoint(oo)):(En.expandByPoint(Xr.min),En.expandByPoint(Xr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ai.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(t,c),ai.add(er)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let h=new L,f=new L,u=new L,d=new at,g=new at,_=new at,p=new L,m=new L;function v(I,C,D){c[I]=c[C]=c[D]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),f.sub(h),u.sub(h),g.sub(d),_.sub(d);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(O),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(O),o[I].add(p),o[C].add(p),o[D].add(p),l[I].add(m),l[C].add(m),l[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,C=M.length;I<C;++I){let D=M[I],O=D.start,F=D.count;for(let B=O,H=Math.min(t.count,O+F);B<H;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new L,A=new L,y=new L,x=new L;function b(I){y.fromBufferAttribute(s,I),x.copy(y);let C=o[I];S.copy(C),S.sub(y.multiplyScalar(y.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),A.crossVectors(x,C);let O=A.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,O)}for(let I=0,C=n.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Ke(u,h,f)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new L,_0=new L,x0=new Xt,Rn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sh.subVectors(n,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||x0.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},v0=0,Pi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=br(),this.name="",this.type="Material",this.blending=yr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ci=new L,rh=new L,lo=new L,co=new L,dr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rh.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rh).addScaledVector(lo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,S=Math.abs(l),A=Math.abs(c),y=Math.abs(h),x,b,I,C,D,O,F,B,H,q,V,K;if(S>=A&&S>=y?(I=l,O=f,H=g,K=m,l>=0?(x=c,b=h,C=u,D=d,F=_,B=p,q=v,V=M):(x=h,b=c,C=d,D=u,F=p,B=_,q=M,V=v)):A>=y?(I=c,O=u,H=_,K=v,c>=0?(x=h,b=l,C=d,D=f,F=p,B=g,q=M,V=m):(x=l,b=h,C=f,D=d,F=g,B=p,q=m,V=M)):(I=h,O=d,H=p,K=M,h>=0?(x=l,b=c,C=f,D=u,F=g,B=_,q=m,V=v):(x=c,b=l,C=u,D=f,F=_,B=g,q=v,V=m)),I===0)return null;let X=x/I,tt=b/I,ft=1/I,At=C-X*O,Jt=D-tt*O,Y=F-X*H,vt=B-tt*H,Rt=q-X*K,Ft=V-tt*K,yt=Rt*vt-Ft*Y,Ot=At*Ft-Jt*Rt,Pe=Y*Jt-vt*At;if(s){if(yt<0||Ot<0||Pe<0)return null}else if((yt<0||Ot<0||Pe<0)&&(yt>0||Ot>0||Pe>0))return null;let Bt=yt+Ot+Pe;if(Bt===0)return null;let ne=ft*(yt*O+Ot*H+Pe*K);return(Bt>0?ne<0:ne>0)?null:this.at(ne/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rd=new me,xs=new dr,ho=new Ms,Cd=new L,uo=new L,fo=new L,po=new L,Id=new L,Pd=new L,Ld=new L,mo=new at,go=new at,_o=new at,ah=new Ce,xo=new Ce,Dd=new L,vo=new L,Me=class extends _n{constructor(t=new Ne,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){xo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(ah.fromBufferAttribute(a[c],e),o?xo.addScaledVector(ah,f):xo.addScaledVector(ah.sub(n),f))}n.add(xo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(ho.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ho,Cd)===null||xs.origin.distanceToSquared(Cd)>(t.far-t.near)**2))&&(Rd.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,A=M;S<A;S+=3){let y=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);s=yo(this,m,t,n,c,h,f,y,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),M=o.getX(p+1),S=o.getX(p+2);s=yo(this,a,t,n,c,h,f,v,M,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,A=M;S<A;S+=3){let y=S,x=S+1,b=S+2;s=yo(this,m,t,n,c,h,f,y,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let v=p,M=p+1,S=p+2;s=yo(this,a,t,n,c,h,f,v,M,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function y0(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===is,o),l===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:i}}function yo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,uo),i.getVertexAttribute("position",l,fo),i.getVertexAttribute("position",c,po);let h=y0(i,t,e,n,uo,fo,po,Dd);if(h){let f=new L;ea.getBarycoord(Dd,uo,fo,po,f),s&&(i.getVertexAttribute("uv",o,mo),i.getVertexAttribute("uv",l,go),i.getVertexAttribute("uv",c,_o),h.uv=new at().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(_o,f.z)),r&&(i.getVertexAttribute("uv1",o,mo),i.getVertexAttribute("uv1",l,go),i.getVertexAttribute("uv1",c,_o),h.uv1=new at().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(_o,f.z)),a&&(i.getVertexAttribute("normal",o,Id),i.getVertexAttribute("normal",l,Pd),i.getVertexAttribute("normal",c,Ld),h.normal=new L().addScaledVector(Id,f.x).addScaledVector(Pd,f.y).addScaledVector(Ld,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};ea.getNormal(uo,fo,po,u.normal),h.face=u,h.barycoord=f}return h}var $o=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=new Ms,M0=new at(.5,.5),Mo=new L,ji=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],M=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,m-g,A-v).normalize(),s[1].setComponents(c+a,d+h,m+g,A+v).normalize(),s[2].setComponents(c+o,d+f,m+_,A+M).normalize(),s[3].setComponents(c-o,d-f,m-_,A-M).normalize(),n)s[4].setComponents(l,u,p,S).normalize(),s[5].setComponents(c-l,d-u,m-p,A-S).normalize();else if(s[4].setComponents(c-l,d-u,m-p,A-S).normalize(),e===kn)s[5].setComponents(c+l,d+u,m+p,A+S).normalize();else if(e===or)s[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=M0.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new me,qo=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ss=class extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ud=new me,mh=new dr,So=new Ms,bo=new L,fr=class extends _n{constructor(t=new Ne,e=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;Ud.copy(s).invert(),mh.copy(t.ray).applyMatrix4(Ud);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,_=d;g<_;g++){let p=c.getX(g);bo.fromBufferAttribute(f,p),Fd(bo,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,_=d;g<_;g++)bo.fromBufferAttribute(f,g),Fd(bo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fd(i,t,e,n,s,r,a){let o=mh.distanceSqToPoint(i);if(o<e){let l=new L;mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends gn{constructor(t=[],e=Di,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pr=class extends gn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends gn{constructor(t,e,n=Kn,s,r,a,o=Fe,l=Fe,c,h=hi,f=1){if(h!==hi&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends Li{constructor(t,e=Kn,n=Di,s,r,a=Fe,o=Fe,l,c=hi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qi=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function g(_,p,m,v,M,S,A,y,x,b,I){let C=S/x,D=A/b,O=S/2,F=A/2,B=y/2,H=x+1,q=b+1,V=0,K=0,X=new L;for(let tt=0;tt<q;tt++){let ft=tt*D-F;for(let At=0;At<H;At++){let Jt=At*C-O;X[_]=Jt*v,X[p]=ft*M,X[m]=B,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[m]=y>0?1:-1,h.push(X.x,X.y,X.z),f.push(At/x),f.push(1-tt/b),V+=1}}for(let tt=0;tt<b;tt++)for(let ft=0;ft<x;ft++){let At=u+ft+H*tt,Jt=u+ft+H*(tt+1),Y=u+(ft+1)+H*(tt+1),vt=u+(ft+1)+H*tt;l.push(At,Jt,vt),l.push(Jt,Y,vt),K+=6}o.addGroup(d,K,I),d+=K,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var jn=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,_=[],p=n/2,m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function v(){let S=new L,A=new L,y=0,x=(e-t)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,D=C*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,B=F*l+o,H=Math.sin(B),q=Math.cos(B);A.x=D*H,A.y=-C*n+p,A.z=D*q,f.push(A.x,A.y,A.z),S.set(H,x,q).normalize(),u.push(S.x,S.y,S.z),d.push(F,1-C),I.push(g++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=_[I][b],D=_[I+1][b],O=_[I+1][b+1],F=_[I][b+1];(t>0||I!==0)&&(h.push(C,D,F),y+=3),(e>0||I!==r-1)&&(h.push(D,O,F),y+=3)}c.addGroup(m,y,0),m+=y}function M(S){let A=g,y=new at,x=new L,b=0,I=S===!0?t:e,C=S===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*C,0),u.push(0,C,0),d.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let B=O/s*l+o,H=Math.cos(B),q=Math.sin(B);x.x=I*q,x.y=p*C,x.z=I*H,f.push(x.x,x.y,x.z),u.push(0,C,0),y.x=H*.5+.5,y.y=q*.5*C+.5,d.push(y.x,y.y),g++}for(let O=0;O<s;O++){let F=A+O,B=D+O;S===!0?h.push(B,B+1,F):h.push(B+1,B,F),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},di=class i extends Pn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oa=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new L,S=new L,A=new L;for(let y=0;y<e.length;y+=3)d(e[y+0],M),d(e[y+1],S),d(e[y+2],A),l(M,S,A,v)}function l(v,M,S,A){let y=A+1,x=[];for(let b=0;b<=y;b++){x[b]=[];let I=v.clone().lerp(S,b/y),C=M.clone().lerp(S,b/y),D=y-b;for(let O=0;O<=D;O++)O===0&&b===y?x[b][O]=I:x[b][O]=I.clone().lerp(C,O/D)}for(let b=0;b<y;b++)for(let I=0;I<2*(y-b)-1;I++){let C=Math.floor(I/2);I%2===0?(u(x[b][C+1]),u(x[b+1][C]),u(x[b][C])):(u(x[b][C+1]),u(x[b+1][C+1]),u(x[b+1][C]))}}function c(v){let M=new L;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(v),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){let v=new L;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let S=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(S,1-A)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let M=a[v+0],S=a[v+2],A=a[v+4],y=Math.max(M,S,A),x=Math.min(M,S,A);y>.9&&x<.1&&(M<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,M){let S=v*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function g(){let v=new L,M=new L,S=new L,A=new L,y=new at,x=new at,b=new at;for(let I=0,C=0;I<r.length;I+=9,C+=6){v.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),y.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),A.copy(v).add(M).add(S).divideScalar(3);let D=p(A);_(y,C+0,v,D),_(x,C+2,M,D),_(b,C+4,S,D)}}function _(v,M,S,A){A<0&&v.x===1&&(a[M]=v.x-1),S.x===0&&S.z===0&&(a[M]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new me;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yo=class extends mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Od=new L,Bd=new L,oh=new Qh,lh=new Qh,ch=new Qh,Zo=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Bd.subVectors(s[0],s[1]).add(s[0]),c=Bd);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),oh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,p),lh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,p),ch.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),lh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ch.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(oh.calc(l),lh.calc(l),ch.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function S0(i,t){let e=1-i;return e*e*t}function b0(i,t){return 2*(1-i)*i*t}function w0(i,t){return i*i*t}function qr(i,t,e,n){return S0(i,t)+b0(i,e)+w0(i,n)}function T0(i,t){let e=1-i;return e*e*e*t}function A0(i,t){let e=1-i;return 3*e*e*i*t}function E0(i,t){return 3*(1-i)*i*i*t}function R0(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return T0(i,t)+A0(i,e)+E0(i,n)+R0(i,s)}var la=class extends Ln{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends Ln{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y),Yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends Ln{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Ln{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Ln{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,s.x,r.x,a.x),qr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Ln{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qr(t,s.x,r.x,a.x),qr(t,s.y,r.y,a.y),qr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(zd(o,l.x,c.x,h.x,f.x),zd(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Zo,CubicBezierCurve:la,CubicBezierCurve3:Jo,EllipseCurve:mr,LineCurve:ca,LineCurve3:jo,QuadraticBezierCurve:ha,QuadraticBezierCurve3:Qo,SplineCurve:ua}),Ko=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},da=class extends Ko{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ca(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ha(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new la(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ua(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bs=class extends da{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new da().fromJSON(s))}return this}};function C0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Of(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=N0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return fa(r,a,e,o,l,c,0),a}function Of(i,t,e,n,s){let r;if(s===X0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=kd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=kd(a/n|0,i[a],i[a+1],r);return r&&gr(r,r.next)&&(ma(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&z0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?P0(i,n,s,r):I0(i)){t.push(l.i,i.i,c.i),ma(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=L0(ws(i),t),fa(i,t,e,n,s,r,2)):a===2&&D0(i,t,e,n,s,r):fa(ws(i),t,e,n,s,r,1);break}}}function I0(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&$r(s,o,r,l,a,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function P0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),_=Math.max(o,l,c),p=Math.max(h,f,u),m=_h(d,g,t,e,n),v=_h(_,p,t,e,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=m&&S&&S.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&$r(o,h,l,f,c,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&$r(o,h,l,f,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&$r(o,h,l,f,c,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&$r(o,h,l,f,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function L0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!gr(n,s)&&zf(n,e,e.next,s)&&pa(n,s)&&pa(s,n)&&(t.push(n.i,e.i,s.i),ma(e),ma(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function D0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&V0(a,o)){let l=kf(a,o);a=ws(a,a.next),l=ws(l,l.next),fa(a,t,e,n,s,r,0),fa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function N0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Of(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(G0(c))}s.sort(U0);for(let r=0;r<s.length;r++)e=F0(s[r],e);return e}function U0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function F0(i,t){let e=O0(i,t);if(!e)return t;let n=kf(e,i);return ws(n,n.next),ws(e,e.next)}function O0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(gr(i,e))return e;do{if(gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Bf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);pa(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&B0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function B0(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function z0(i,t,e,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k0(s)}function k0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function _h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function G0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function $r(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Bf(i,t,e,n,s,r,a,o)}function V0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H0(i,t)&&(pa(i,t)&&pa(t,i)&&W0(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||gr(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function zf(i,t,e,n){let s=To(Ue(i,t,e)),r=To(Ue(i,t,n)),a=To(Ue(e,n,i)),o=To(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&wo(i,e,t)||r===0&&wo(i,n,t)||a===0&&wo(e,i,n)||o===0&&wo(e,t,n))}function wo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function To(i){return i>0?1:i<0?-1:0}function H0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pa(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function W0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kf(i,t){let e=xh(i.i,i.x,i.y),n=xh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kd(i,t,e,n){let s=xh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function X0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var vh=class{static triangulate(t,e,n=2){return C0(t,e,n)}},ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gd(t),Vd(n,t);let a=t.length;e.forEach(Gd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Vd(n,e[l]);let o=vh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _r=class i extends Ne{constructor(t=new bs([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:$0,M,S=!1,A,y,x,b;if(m){M=m.getSpacedPoints(h),S=!0,u=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,Q),y=new L,x=new L,b=new L}u||(p=0,d=0,g=0,_=0);let I=o.extractPoints(c),C=I.shape,D=I.holes;!ys.isClockWise(C)&&(C=C.reverse());for(let Q=0,ut=D.length;Q<ut;Q++){let lt=D[Q];ys.isClockWise(lt)&&(D[Q]=lt.reverse())}function F(Q){let lt=10000000000000001e-36,Et=Q[0];for(let _t=1;_t<=Q.length;_t++){let jt=_t%Q.length,Nt=Q[jt],ie=Nt.x-Et.x,le=Nt.y-Et.y,xe=ie*ie+le*le,U=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),Ve=lt*U*U;if(xe<=Ve){Q.splice(jt,1),_t--;continue}Et=Nt}}F(C),D.forEach(F);let B=D.length,H=C;for(let Q=0;Q<B;Q++){let ut=D[Q];C=C.concat(ut)}function q(Q,ut,lt){return ut||kt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ut,lt)}let V=C.length;function K(Q,ut,lt){let Et,_t,jt,Nt=Q.x-ut.x,ie=Q.y-ut.y,le=lt.x-Q.x,xe=lt.y-Q.y,U=Nt*Nt+ie*ie,Ve=Nt*xe-ie*le;if(Math.abs(Ve)>Number.EPSILON){let se=Math.sqrt(U),Ae=Math.sqrt(le*le+xe*xe),ct=ut.x-ie/se,Oe=ut.y+Nt/se,zt=lt.x-xe/Ae,$t=lt.y+le/Ae,R=((zt-ct)*xe-($t-Oe)*le)/(Nt*xe-ie*le);Et=ct+Nt*R-Q.x,_t=Oe+ie*R-Q.y;let w=Et*Et+_t*_t;if(w<=2)return new at(Et,_t);jt=Math.sqrt(w/2)}else{let se=!1;Nt>Number.EPSILON?le>Number.EPSILON&&(se=!0):Nt<-Number.EPSILON?le<-Number.EPSILON&&(se=!0):Math.sign(ie)===Math.sign(xe)&&(se=!0),se?(Et=-ie,_t=Nt,jt=Math.sqrt(U)):(Et=Nt,_t=ie,jt=Math.sqrt(U/2))}return new at(Et/jt,_t/jt)}let X=[];for(let Q=0,ut=H.length,lt=ut-1,Et=Q+1;Q<ut;Q++,lt++,Et++)lt===ut&&(lt=0),Et===ut&&(Et=0),X[Q]=K(H[Q],H[lt],H[Et]);let tt=[],ft,At=X.concat();for(let Q=0,ut=B;Q<ut;Q++){let lt=D[Q];ft=[];for(let Et=0,_t=lt.length,jt=_t-1,Nt=Et+1;Et<_t;Et++,jt++,Nt++)jt===_t&&(jt=0),Nt===_t&&(Nt=0),ft[Et]=K(lt[Et],lt[jt],lt[Nt]);tt.push(ft),At=At.concat(ft)}let Jt;if(p===0)Jt=ys.triangulateShape(H,D);else{let Q=[],ut=[];for(let lt=0;lt<p;lt++){let Et=lt/p,_t=d*Math.cos(Et*Math.PI/2),jt=g*Math.sin(Et*Math.PI/2)+_;for(let Nt=0,ie=H.length;Nt<ie;Nt++){let le=q(H[Nt],X[Nt],jt);Ot(le.x,le.y,-_t),Et===0&&Q.push(le)}for(let Nt=0,ie=B;Nt<ie;Nt++){let le=D[Nt];ft=tt[Nt];let xe=[];for(let U=0,Ve=le.length;U<Ve;U++){let se=q(le[U],ft[U],jt);Ot(se.x,se.y,-_t),Et===0&&xe.push(se)}Et===0&&ut.push(xe)}}Jt=ys.triangulateShape(Q,ut)}let Y=Jt.length,vt=g+_;for(let Q=0;Q<V;Q++){let ut=u?q(C[Q],At[Q],vt):C[Q];S?(x.copy(A.normals[0]).multiplyScalar(ut.x),y.copy(A.binormals[0]).multiplyScalar(ut.y),b.copy(M[0]).add(x).add(y),Ot(b.x,b.y,b.z)):Ot(ut.x,ut.y,0)}for(let Q=1;Q<=h;Q++)for(let ut=0;ut<V;ut++){let lt=u?q(C[ut],At[ut],vt):C[ut];S?(x.copy(A.normals[Q]).multiplyScalar(lt.x),y.copy(A.binormals[Q]).multiplyScalar(lt.y),b.copy(M[Q]).add(x).add(y),Ot(b.x,b.y,b.z)):Ot(lt.x,lt.y,f/h*Q)}for(let Q=p-1;Q>=0;Q--){let ut=Q/p,lt=d*Math.cos(ut*Math.PI/2),Et=g*Math.sin(ut*Math.PI/2)+_;for(let _t=0,jt=H.length;_t<jt;_t++){let Nt=q(H[_t],X[_t],Et);Ot(Nt.x,Nt.y,f+lt)}for(let _t=0,jt=D.length;_t<jt;_t++){let Nt=D[_t];ft=tt[_t];for(let ie=0,le=Nt.length;ie<le;ie++){let xe=q(Nt[ie],ft[ie],Et);S?Ot(xe.x,xe.y+M[h-1].y,M[h-1].x+lt):Ot(xe.x,xe.y,f+lt)}}}Rt(),Ft();function Rt(){let Q=s.length/3;if(u){let ut=0,lt=V*ut;for(let Et=0;Et<Y;Et++){let _t=Jt[Et];Pe(_t[2]+lt,_t[1]+lt,_t[0]+lt)}ut=h+p*2,lt=V*ut;for(let Et=0;Et<Y;Et++){let _t=Jt[Et];Pe(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let ut=0;ut<Y;ut++){let lt=Jt[ut];Pe(lt[2],lt[1],lt[0])}for(let ut=0;ut<Y;ut++){let lt=Jt[ut];Pe(lt[0]+V*h,lt[1]+V*h,lt[2]+V*h)}}n.addGroup(Q,s.length/3-Q,0)}function Ft(){let Q=s.length/3,ut=0;yt(H,ut),ut+=H.length;for(let lt=0,Et=D.length;lt<Et;lt++){let _t=D[lt];yt(_t,ut),ut+=_t.length}n.addGroup(Q,s.length/3-Q,1)}function yt(Q,ut){let lt=Q.length;for(;--lt>=0;){let Et=lt,_t=lt-1;_t<0&&(_t=Q.length-1);for(let jt=0,Nt=h+p*2;jt<Nt;jt++){let ie=V*jt,le=V*(jt+1),xe=ut+Et+ie,U=ut+_t+ie,Ve=ut+_t+le,se=ut+Et+le;Bt(xe,U,Ve,se)}}}function Ot(Q,ut,lt){l.push(Q),l.push(ut),l.push(lt)}function Pe(Q,ut,lt){ne(Q),ne(ut),ne(lt);let Et=s.length/3,_t=v.generateTopUV(n,s,Et-3,Et-2,Et-1);pe(_t[0]),pe(_t[1]),pe(_t[2])}function Bt(Q,ut,lt,Et){ne(Q),ne(ut),ne(Et),ne(ut),ne(lt),ne(Et);let _t=s.length/3,jt=v.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);pe(jt[0]),pe(jt[1]),pe(jt[3]),pe(jt[1]),pe(jt[2]),pe(jt[3])}function ne(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function pe(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return q0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gh[s.type]().fromJSON(s)),new i(n,t.options)}},$0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-f),new at(u,1-g),new at(_,1-m)]:[new at(o,1-l),new at(h,1-f),new at(d,1-g),new at(p,1-m)]}};function q0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ga=class i extends oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _a=class i extends oa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},xa=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*u-a;for(let M=0;M<c;M++){let S=M*f-r;g.push(S,-v,0),_.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let M=v+c*m,S=v+c*(m+1),A=v+1+c*(m+1),y=v+1+c*m;d.push(M,S,y),d.push(S,A,y)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ts=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new L,g=new at;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let v=m+p,M=v,S=v+n+1,A=v+n+2,y=v+1;o.push(M,S,y),o.push(S,A,y)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var As=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,u=new L,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],M=m/n,S=a+M*o,A=t*Math.cos(S),y=Math.sqrt(t*t-A*A),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,C=s+I*r;f.x=-y*Math.cos(C),f.y=A,f.z=y*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(I+x,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let M=h[m][v+1],S=h[m][v],A=h[m+1][v],y=h[m+1][v+1];(m!==0||a>0)&&d.push(M,S,y),(m!==n-1||l<Math.PI)&&d.push(S,A,y)}this.setIndex(d),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qn=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new L,d=new L,g=new L;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,M=(s+1)*(_-1)+p,S=(s+1)*_+p;l.push(m,v,S),l.push(v,M,S)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hd(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Y0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Gf={clone:Ns,merge:ln},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ki=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var el=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=t,o=2*e-n;break;case ph:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:a=t,l=2*n-e;break;case ph:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,M=(-1-d)*p+(1.5+d)*_+.5*g,S=d*p-d*_;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[c+A]+M*a[l+A]+S*a[f+A];return r}},sl=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},rl=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends ts{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=d*u+g*2,v=f[m],M=f[m+1],S=t*u+g*2,A=h[S],y=h[S+1],x=Q0(n,e,v,A,s);r[g]=Vf(x,_,M,y,p)}return r}};function Vf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function j0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Q0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Vf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=j0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ao(t.settings)&&(n.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Io:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ao(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ao(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Km(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Io,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Go;var es=class extends Dn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Zr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="color";var ll=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="number";var cl=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},va=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Dn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Zr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hf=new ul,dl=class{constructor(t){this.manager=t!==void 0?t:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Es=class extends ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hh=new me,$d=new L,qd=new L,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new L,Ro=new tn,oi=new L,Ma=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,Ro,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Eo,Ro,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new L,Yd=new at,Zd=new at,on=class extends Ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Yd,Zd),e.subVectors(Zd,Yd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sa=class extends Ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yh=class extends fl{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ir=-90,sr=1,xr=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new on(ir,sr,t,e);r.layers=this.layers,this.add(r);let a=new on(ir,sr,t,e);a.layers=this.layers,this.add(a);let o=new on(ir,sr,t,e);o.layers=this.layers,this.add(o);let l=new on(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new on(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pl=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tu="\\[\\]\\.:\\/",K0=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",tg="[^"+tu.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",eu),ng=/(WCOD+)?/.source.replace("WCOD",tg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),rg=new RegExp("^"+eg+ng+ig+sg+"$"),ag=["material","materials","bones","map"],Co=["__proto__","constructor","prototype"],Mh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(t){let e=rg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Co.includes(n)||Co.includes(e.objectIndex)||Co.includes(s)||Co.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Mh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new Float32Array(1);var Jd=new me,ba=class{constructor(t,e,n=0,s=1/0){this.ray=new dr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jd),this}intersectObject(t,e=!0,n=[]){return Sh(t,this,n,e),n.sort(jd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sh(t[s],this,n,e);return n.sort(jd),n}};function jd(i,t){return i.distance-t.distance}function Sh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Sh(r[a],t,e,!0)}}var ou=class ou{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ou.prototype.isMatrix2=!0;var bh=ou;function nu(i,t,e,n){let s=og(n);switch(e){case Hh:return i*t;case Xh:return i*t/s.components*s.byteLength;case yl:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case Ml:return i*t*2/s.components*s.byteLength;case Wh:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Sl:return i*t*4/s.components*s.byteLength;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:case Al:return Math.max(i,16)*Math.max(t,8)/4;case bl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Rl:case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Ia:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ql:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function og(i){switch(i){case wn:case zh:return{byteLength:1,components:1};case Sr:case kh:case ti:return{byteLength:2,components:1};case xl:case vl:return{byteLength:2,components:4};case Kn:case _l:case Gn:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function up(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cg(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let _=u[d],p=u[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,u[d]=p)}u.length=d+1;for(let g=0,_=u.length;g<_;g++){let p=u[g];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e_=`#ifdef USE_ANISOTROPY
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
#endif`,n_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a_=`PhysicalMaterial material;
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
#endif`,o_=`uniform sampler2D dfgLUT;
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
}`,l_=`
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,__=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v_=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b_=`#if defined( USE_MORPHCOLORS )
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
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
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
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L_=`#ifdef USE_NORMALMAP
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
#endif`,D_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,K_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform float backgroundBlurriness;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`uniform float scale;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Cx=`#define NORMAL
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
}`,Ix=`#define NORMAL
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
}`,Px=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define STANDARD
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
}`,Nx=`#define STANDARD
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
}`,Ux=`#define TOON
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
}`,Fx=`#define TOON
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
}`,Ox=`uniform float size;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,kx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:dg,alphamap_pars_fragment:fg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:_g,batching_pars_vertex:xg,batching_vertex:vg,begin_vertex:yg,beginnormal_vertex:Mg,bsdfs:Sg,iridescence_fragment:bg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Rg,color_fragment:Cg,color_pars_fragment:Ig,color_pars_vertex:Pg,color_vertex:Lg,common:Dg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:Og,emissivemap_pars_fragment:Bg,colorspace_fragment:zg,colorspace_pars_fragment:kg,envmap_fragment:Gg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Hg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:e_,envmap_vertex:Xg,fog_vertex:$g,fog_pars_vertex:qg,fog_fragment:Yg,fog_pars_fragment:Zg,gradientmap_pars_fragment:Jg,lightmap_pars_fragment:jg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:Kg,lights_pars_begin:t_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:s_,lights_phong_pars_fragment:r_,lights_physical_fragment:a_,lights_physical_pars_fragment:o_,lights_fragment_begin:l_,lights_fragment_maps:c_,lights_fragment_end:h_,lightprobes_pars_fragment:u_,logdepthbuf_fragment:d_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:m_,map_fragment:g_,map_pars_fragment:__,map_particle_fragment:x_,map_particle_pars_fragment:v_,metalnessmap_fragment:y_,metalnessmap_pars_fragment:M_,morphinstance_vertex:S_,morphcolor_vertex:b_,morphnormal_vertex:w_,morphtarget_pars_vertex:T_,morphtarget_vertex:A_,normal_fragment_begin:E_,normal_fragment_maps:R_,normal_pars_fragment:C_,normal_pars_vertex:I_,normal_vertex:P_,normalmap_pars_fragment:L_,clearcoat_normal_fragment_begin:D_,clearcoat_normal_fragment_maps:N_,clearcoat_pars_fragment:U_,iridescence_pars_fragment:F_,opaque_fragment:O_,packing:B_,premultiplied_alpha_fragment:z_,project_vertex:k_,dithering_fragment:G_,dithering_pars_fragment:V_,roughnessmap_fragment:H_,roughnessmap_pars_fragment:W_,shadowmap_pars_fragment:X_,shadowmap_pars_vertex:$_,shadowmap_vertex:q_,shadowmask_pars_fragment:Y_,skinbase_vertex:Z_,skinning_pars_vertex:J_,skinning_vertex:j_,skinnormal_vertex:Q_,specularmap_fragment:K_,specularmap_pars_fragment:tx,tonemapping_fragment:ex,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:sx,uv_pars_fragment:rx,uv_pars_vertex:ax,uv_vertex:ox,worldpos_vertex:lx,background_vert:cx,background_frag:hx,backgroundCube_vert:ux,backgroundCube_frag:dx,cube_vert:fx,cube_frag:px,depth_vert:mx,depth_frag:gx,distance_vert:_x,distance_frag:xx,equirect_vert:vx,equirect_frag:yx,linedashed_vert:Mx,linedashed_frag:Sx,meshbasic_vert:bx,meshbasic_frag:wx,meshlambert_vert:Tx,meshlambert_frag:Ax,meshmatcap_vert:Ex,meshmatcap_frag:Rx,meshnormal_vert:Cx,meshnormal_frag:Ix,meshphong_vert:Px,meshphong_frag:Lx,meshphysical_vert:Dx,meshphysical_frag:Nx,meshtoon_vert:Ux,meshtoon_frag:Fx,points_vert:Ox,points_frag:Bx,shadow_vert:zx,shadow_frag:kx,sprite_vert:Gx,sprite_frag:Vx},Na=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Is});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===Ls&&(e.minFilter=mn),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Me(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(i,t,e){return new Na(i,{minFilter:Ls,generateMipmaps:t,type:ti,colorSpace:Jr,depthBuffer:e})}function Tr(i,t,e){return new fi({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:xn,blending:Is,depthTest:!1,depthWrite:!1})}function Wf(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hx=256,$f=256,Wx=512,hu=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tc(6/r),16),Hx),o=Math.min(2*a,$f),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sc(a,!1,!1),n.texture.minFilter=mn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tc(s),$f),Wx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xx(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},_i={basic:{uniforms:ln([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ln([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ln([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ln([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ln([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new qt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ln([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ln([bt.points,bt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ln([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ln([bt.common,bt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ln([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ln([bt.sprite,bt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:ln([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:ln([bt.lights,bt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};_i.physical={uniforms:ln([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ec={r:0,b:0,g:0},$x=new me,dp=new Xt;dp.set(-1,0,0,0,1,0,0,0,1);function qx(i,t,e,n,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,g=null;function _(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Di||x===ss||x===wa||x===Ta)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(A):y=t.get(y)}return y}function p(A){let y=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let b=A.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==b){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new hu(i)),x.renderTarget=g.fromTexture(y,b,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(A){let y=!1,x=_(A);x===null?M(a,o):x&&x.isColor&&(M(x,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,y){let x=_(y);x&&x.isCubeTexture?(c===void 0&&(c=new Me(new Qi(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Ns(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dp),c.material.toneMapped=he.getTransfer(x.colorSpace)!==be,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Me(new xa(2,2),new fi({name:"BackgroundMaterial",uniforms:Ns(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,y){A.getRGB(ec,Kh(i)),e.buffers.color.setClear(ec.r,ec.g,ec.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:m,addToRenderList:v,dispose:S}}function Yx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,O,F,B,H){let q=!1,V=f(D,B,F,O);r!==V&&(r=V,c(r.object)),q=d(D,B,F,H),q&&g(D,B,F,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(D,O,F,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,F,B){let H=B.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let V=D.isInstancedMesh===!0?D.id:0,K=q[V];K===void 0&&(K={},q[V]=K);let X=K[F.id];X===void 0&&(X={},K[F.id]=X);let tt=X[H];return tt===void 0&&(tt=u(l()),X[H]=tt),tt}function u(D){let O=[],F=[],B=[];for(let H=0;H<e;H++)O[H]=0,F[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:B,object:D,attributes:{},index:null}}function d(D,O,F,B){let H=r.attributes,q=O.attributes,V=0,K=F.getAttributes();for(let X in K)if(K[X].location>=0){let ft=H[X],At=q[X];if(At===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),ft===void 0||ft.attribute!==At||At&&ft.data!==At.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(D,O,F,B){let H={},q=O.attributes,V=0,K=F.getAttributes();for(let X in K)if(K[X].location>=0){let ft=q[X];ft===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ft=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ft=D.instanceColor));let At={};At.attribute=ft,ft&&ft.data&&(At.data=ft.data),H[X]=At,V++}r.attributes=H,r.attributesNum=V,r.index=B}function _(){let D=r.newAttributes;for(let O=0,F=D.length;O<F;O++)D[O]=0}function p(D){m(D,0)}function m(D,O){let F=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;F[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),H[D]!==O&&(i.vertexAttribDivisor(D,O),H[D]=O)}function v(){let D=r.newAttributes,O=r.enabledAttributes;for(let F=0,B=O.length;F<B;F++)O[F]!==D[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function M(D,O,F,B,H,q,V){V===!0?i.vertexAttribIPointer(D,O,F,H,q):i.vertexAttribPointer(D,O,F,B,H,q)}function S(D,O,F,B){_();let H=B.attributes,q=F.getAttributes(),V=O.defaultAttributeValues;for(let K in q){let X=q[K];if(X.location>=0){let tt=H[K];if(tt===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let ft=tt.normalized,At=tt.itemSize,Jt=t.get(tt);if(Jt===void 0)continue;let Y=Jt.buffer,vt=Jt.type,Rt=Jt.bytesPerElement,Ft=vt===i.INT||vt===i.UNSIGNED_INT||tt.gpuType===_l;if(tt.isInterleavedBufferAttribute){let yt=tt.data,Ot=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Pe=tt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Bt=0;Bt<X.locationSize;Bt++)m(X.location+Bt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)p(X.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Bt=0;Bt<X.locationSize;Bt++)M(X.location+Bt,At/X.locationSize,vt,ft,Ot*Rt,(Pe+At/X.locationSize*Bt)*Rt,Ft)}else{if(tt.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)m(X.location+yt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let yt=0;yt<X.locationSize;yt++)p(X.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let yt=0;yt<X.locationSize;yt++)M(X.location+yt,At/X.locationSize,vt,ft,At*Rt,At/X.locationSize*yt*Rt,Ft)}}else if(V!==void 0){let ft=V[K];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(X.location,ft);break;case 3:i.vertexAttrib3fv(X.location,ft);break;case 4:i.vertexAttrib4fv(X.location,ft);break;default:i.vertexAttrib1fv(X.location,ft)}}}}v()}function A(){I();for(let D in n){let O=n[D];for(let F in O){let B=O[F];for(let H in B){let q=B[H];for(let V in q)h(q[V].object),delete q[V];delete B[H]}}delete n[D]}}function y(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let F in O){let B=O[F];for(let H in B){let q=B[H];for(let V in q)h(q[V].object),delete q[V];delete B[H]}}delete n[D.id]}function x(D){for(let O in n){let F=n[O];for(let B in F){let H=F[B];if(H[D.id]===void 0)continue;let q=H[D.id];for(let V in q)h(q[V].object),delete q[V];delete H[D.id]}}}function b(D){for(let O in n){let F=n[O],B=D.isInstancedMesh===!0?D.id:0,H=F[B];if(H!==void 0){for(let q in H){let V=H[q];for(let K in V)h(V[K].object),delete V[K];delete H[q]}delete F[B],Object.keys(F).length===0&&delete n[O]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Zx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ei&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==wn&&x!==Gn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:A,samples:y}}function jx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Rn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,M=v*4,S=m.clippingState||null;l.value=S,S=h(g,u,M,d);for(let A=0;A!==M;++A)S[A]=e[A];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,S=d;M!==_;++M,S+=4)a.copy(f[M]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var qf=256,Qx=3,Kx=20,fp=256,pp=16,tv=3,ev=new L,nv=new qt,rc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ev}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(nv));let p=new xr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qf,tc(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===ss?this._setSize(t.image.length===0?qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-Qx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iv(),this._integrationMaterial=sv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function iv(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fp}u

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
	`)}function sv(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pp}},`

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
	`)}function rv(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function av(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===wa||d===Ta)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Na(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===wa||d===Ta,_=d===Di||d===ss;if(g||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new rc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new rc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===wa?u.mapping=Di:d===Ta&&(u.mapping=ss),u}function l(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function ov(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function lv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function f(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,M=p.count>=65535?ia:na,S=new M(Math.ceil(v/3)*6,1),A=S.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,I=0;b<v;b+=3){let C=x[b+0],D=x[b+1],O=x[b+2];A[I++]=C,A[I++]=D,A[I++]=D,A[I++]=O,A[I++]=O,A[I++]=C}}else{m=p.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,C=x+1,D=x+2;A[b++]=I,A[b++]=C,A[b++]=C,A[b++]=D,A[b++]=D,A[b++]=I}}S.version=m;let y=r.get(g);y&&t.remove(y),r.set(g,S)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function cv(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function uv(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=o.attributes.position.count*M,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*A*4*f),x=new Kr(y,S,A,f);x.type=Gn,x.needsUpdate=!0;let b=M*4;for(let C=0;C<f;C++){let D=p[C],O=m[C],F=v[C],B=S*A*4*C;for(let H=0;H<D.count;H++){let q=H*b;d===!0&&(s.fromBufferAttribute(D,H),y[B+q+0]=s.x,y[B+q+1]=s.y,y[B+q+2]=s.z,y[B+q+3]=0),g===!0&&(s.fromBufferAttribute(O,H),y[B+q+4]=s.x,y[B+q+5]=s.y,y[B+q+6]=s.z,y[B+q+7]=0),_===!0&&(s.fromBufferAttribute(F,H),y[B+q+8]=s.x,y[B+q+9]=s.y,y[B+q+10]=s.z,y[B+q+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new at(S,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fv={[Ph]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Mr]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function pv(i,t,e,n,s,r){let a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let f=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(h,f),d=new Sa(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,M=[],S=!1,A=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),l!==null&&l.setSize(y,x);for(let b=0;b<M.length;b++){let I=M[b];I.setSize&&I.setSize(y,x)}},this.setEffects=function(y){M=y,S=M.length>0&&M[0].isRenderPass===!0;let x=a.width,b=a.height;M.length>0&&o===null&&(o=new Cn(x,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(x,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Li(x,b),r===!0&&(c.format=mi,c.type=Ds)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<M.length;C++){let D=M[C];D.setSize&&D.setSize(x,b),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(y,x){if(p||y.toneMapping===pi&&M.length===0)return!1;if(v=x,x!==null){let b=x.width,I=x.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return S===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=pi,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=m,p=!0;let x=performance.now(),b=(x-A)/1e3;A=x;let I=a,C=o;for(let D=0;D<M.length;D++){let O=M[D];O.enabled!==!1&&(O.render(y,C,I,b),O.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(g!==y.outputColorSpace||_!==y.toneMapping){g=y.outputColorSpace,_=y.toneMapping,f.defines={},he.getTransfer(g)===be&&(f.defines.SRGB_TRANSFER="");let D=fv[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(v),y.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var mp=new gn,gp=new Li(1,1),_p=new ra(1),xp=new Kr,vp=new Xo,yp=new sa,Yf=[],Zf=[],Jf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Qf.set(n),i.uniformMatrix2fv(this.addr,!1,Qf),Ze(e,n)}}function yv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;jf.set(n),i.uniformMatrix3fv(this.addr,!1,jf),Ze(e,n)}}function Mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),Ze(e,n)}}function Sv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function oc(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function Iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oc(gp):r=mp,e.setTexture2D(t||r,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vp,s)}function Lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oc(_p):r=yp,e.setTextureCube(t||r,s)}function Dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xp,s)}function Nv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return _v;case 35666:return xv;case 35674:return vv;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return bv;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Ev;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Uv(i,t){i.uniform1fv(this.addr,t)}function Fv(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function Ov(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Bv(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function zv(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kv(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gv(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vv(i,t){i.uniform1iv(this.addr,t)}function Hv(i,t){i.uniform2iv(this.addr,t)}function Wv(i,t){i.uniform3iv(this.addr,t)}function Xv(i,t){i.uniform4iv(this.addr,t)}function $v(i,t){i.uniform1uiv(this.addr,t)}function qv(i,t){i.uniform2uiv(this.addr,t)}function Yv(i,t){i.uniform3uiv(this.addr,t)}function Zv(i,t){i.uniform4uiv(this.addr,t)}function Jv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oc(gp):a=mp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function jv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vp,r[a])}function Qv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oc(_p):a=yp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Kv(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xp,r[a])}function ty(i){switch(i){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return zv;case 35675:return kv;case 35676:return Gv;case 5124:case 35670:return Vv;case 35667:case 35671:return Hv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return $v;case 36294:return qv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return Kv}}var uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nv(e.type)}},du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ty(e.type)}},fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Kf(i,t){i.seq.push(t),i.map[t.id]=t}function ey(i,t,e){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),a=lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kf(e,c===void 0?new uu(o,i,t):new du(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new fu(o),Kf(e,f)),e=f}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ey(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function tp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ny=37297,iy=0;function sy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ep=new Xt;function ry(i){he._getMatrix(ep,he.workingColorSpace,i);let t=`mat3( ${ep.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function np(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sy(i.getShaderSource(t),o)}else return r}function ay(i,t){let e=ry(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oy={[Ph]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Nh]:"ACESFilmic",[Fh]:"AgX",[Mr]:"Neutral",[Uh]:"Custom"};function ly(i,t){let e=oy[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new L;function cy(){he.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function uy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Da(i){return i!==""}function ip(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(fy,py)}function py(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pu(e)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(i){return i.replace(my,gy)}function gy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ap(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _y={[Cs]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function xy(i){return _y[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vy={[ss]:"ENVMAP_MODE_REFRACTION"};function yy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var My={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};function Sy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":My[i.combine]||"ENVMAP_BLENDING_NONE"}function by(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yy(e),f=Sy(e),u=hy(e),d=uy(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Da).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(_=[ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?te.tonemapping_pars_fragment:"",e.toneMapping!==pi?ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,ay("linearToOutputTexel",e.outputColorSpace),cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),a=pu(a),a=ip(a,e),a=sp(a,e),o=pu(o),o=ip(o,e),o=sp(o,e),a=rp(a),o=rp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,M=m+p+o,S=tp(s,s.VERTEX_SHADER,v),A=tp(s,s.FRAGMENT_SHADER,M);s.attachShader(g,S),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(S)||"",F=s.getShaderInfoLog(A)||"",B=D.trim(),H=O.trim(),q=F.trim(),V=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,A);else{let X=np(s,S,"vertex"),tt=np(s,A,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+X+`
`+tt)}else B!==""?Ht("WebGLProgram: Program Info Log:",B):(H===""||q==="")&&(K=!1);K&&(C.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:_},fragmentShader:{log:q,prefix:p}})}s.deleteShader(S),s.deleteShader(A),x=new wr(s,g),b=dy(s,g)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,ny)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var wy=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gu(t),e.set(t,n)),n}},gu=class{constructor(t){this.id=wy++,this.code=t,this.usedTimes=0}};function Ty(i){return i===rs||i===Ia||i===Pa}function Ay(i,t,e,n,s,r){let a=new hr,o=new mu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,C,D,O){let F=C.fog,B=D.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||H,q),K=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ht("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ft=tt!==void 0?tt.length:0,At=0;B.morphAttributes.position!==void 0&&(At=1),B.morphAttributes.normal!==void 0&&(At=2),B.morphAttributes.color!==void 0&&(At=3);let Jt,Y,vt,Rt;if(K){let St=_i[K];Jt=St.vertexShader,Y=St.fragmentShader}else{Jt=x.vertexShader,Y=x.fragmentShader;let St=o.getVertexShaderStage(x),Kt=o.getFragmentShaderStage(x);o.update(x,St,Kt),vt=St.id,Rt=Kt.id}let Ft=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,Pe=D.isBatchedMesh===!0,Bt=!!x.map,ne=!!x.matcap,pe=!!V,Q=pe&&V.isPMREMTexture===!0,ut=!!x.aoMap,lt=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,_t=!!x.normalMap,jt=!!x.displacementMap,Nt=!!x.emissiveMap,ie=!!x.metalnessMap,le=!!x.roughnessMap,xe=x.anisotropy>0,U=x.clearcoat>0,Ve=x.diffuseRoughness>0,se=x.dispersion>0,Ae=x.retroreflectivity>0,ct=x.iridescence>0,Oe=x.sheen>0,zt=x.transmission>0,$t=xe&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,w=U&&!!x.clearcoatNormalMap,z=U&&!!x.clearcoatRoughnessMap,et=Ve&&!!x.diffuseRoughnessMap,j=ct&&!!x.iridescenceMap,ht=ct&&!!x.iridescenceThicknessMap,pt=Oe&&!!x.sheenColorMap,Z=Oe&&!!x.sheenRoughnessMap,J=!!x.specularMap,dt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,P=zt&&!!x.transmissionMap,$=zt&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,xt=x.alphaTest>0,Mt=!!x.alphaHash,Vt=!!x.extensions,it=pi;x.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(it=i.toneMapping);let Qt=Q?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Dt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Jt,fragmentShader:Y,defines:x.defines,customVertexShaderID:vt,customFragmentShaderID:Rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Pe,batchingColor:Pe&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:ne,envMap:pe,envMapMode:pe&&V.mapping,envMapPMREM:Q,envMapMaxLod:Q?Qt.length-1:null,envMapSize:Q?Qt[0].width:null,aoMap:ut,lightMap:lt,bumpMap:Et,normalMap:_t,displacementMap:jt,emissiveMap:Nt,normalMapObjectSpace:_t&&x.normalMapType===wf,normalMapTangentSpace:_t&&x.normalMapType===Kl,packedNormalMap:_t&&x.normalMapType===Kl&&Ty(x.normalMap.format),metalnessMap:ie,roughnessMap:le,anisotropy:xe,anisotropyMap:$t,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:Ve,diffuseRoughnessMap:et,dispersion:se,retroreflection:Ae,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:ht,sheen:Oe,sheenColorMap:pt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:dt,specularIntensityMap:Ct,transmission:zt,transmissionMap:P,thicknessMap:$,gradientMap:nt,opaque:x.transparent===!1&&x.blending===yr&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:xt,alphaHash:Mt,combine:x.combine,mapUv:Bt&&d(x.map.channel),aoMapUv:ut&&d(x.aoMap.channel),lightMapUv:lt&&d(x.lightMap.channel),bumpMapUv:Et&&d(x.bumpMap.channel),normalMapUv:_t&&d(x.normalMap.channel),displacementMapUv:jt&&d(x.displacementMap.channel),emissiveMapUv:Nt&&d(x.emissiveMap.channel),metalnessMapUv:ie&&d(x.metalnessMap.channel),roughnessMapUv:le&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:dt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ct&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_t||xe),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Bt||rt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&_t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:At,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&he.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bn,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=u[x.type],I;if(b){let C=_i[b];I=Gf.clone(C.uniforms)}else I=x.uniforms;return I}function M(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new by(i,b,x,s),c.push(I),h.set(b,I)),I}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:y}}function Ey(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ry(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function op(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,_,p,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,d,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let M=o(u,d,g,_,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(u,d,g,_,p,m){let v=o(u,d,g,_,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||Ry),n.length>1&&n.sort(d||op),s.length>1&&s.sort(d||op)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lp,i.set(n,[a])):s>=r.length?(a=new lp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Iy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new qt};break;case"SpotLight":e={position:new L,direction:new L,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ly=0;function Dy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ny(i){let t=new Iy,e=Py(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new me,a=new me;function o(c){let h=0,f=0,u=0,d=0,g=0,_=0,p=0,m=0,v=0,M=0,S=0,A=0,y=0,x=0,b=0,I=0;c.sort(Dy);for(let D=0,O=c.length;D<O;D++){let F=c[D],B=F.color,H=F.intensity,q=F.distance,V=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===rs?V=F.shadow.map.texture:V=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=B.r*H,f+=B.g*H,u+=B.b*H;else if(F.isSunLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,tt=e.get(F);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=V;let ft=X.getViewportCount();for(let At=0;At<ft;At++)n.sunShadowMatrix[_+At]=X.getMatrix(At),n.sunShadowCascade[_+At]=X._cascadeData[At];_+=ft,g++}n.sun[d]=K,d++}else if(F.isDirectionalLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,tt=e.get(F);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=F.shadow.matrix,A++}n.directional[p]=K,p++}else if(F.isSpotLight){let K=t.get(F);K.position.setFromMatrixPosition(F.matrixWorld),K.color.copy(B).multiplyScalar(H),K.distance=q,K.coneCos=Math.cos(F.angle),K.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),K.decay=F.decay,n.spot[v]=K;let X=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,X.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[v]=X.matrix,F.castShadow){let tt=e.get(F);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=V,x++}v++}else if(F.isRectAreaLight){let K=t.get(F);K.color.copy(B).multiplyScalar(H),K.halfWidth.set(F.width*.5,0,0),K.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=K,M++}else if(F.isPointLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),K.distance=F.distance,K.decay=F.decay,F.castShadow){let X=F.shadow,tt=e.get(F);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=F.shadow.matrix,y++}n.point[m]=K,m++}else if(F.isHemisphereLight){let K=t.get(F);K.skyColor.copy(F.color).multiplyScalar(H),K.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[S]=K,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==S||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=p,C.pointLength=m,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=S,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=b,n.version=Ly++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let S=c[v];if(S.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(S.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function cp(i){let t=new Ny(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Uy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cp(i),t.set(s,[o])):r>=a.length?(o=new cp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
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
}`,By=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],zy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],hp=new me,La=new L,cu=new L;function ky(i,t,e){let n=new ji,s=new at,r=new at,a=new Ce,o=new el,l=new nl,c={},h=e.maxTextureSize,f={[is]:xn,[xn]:is,[bn]:bn},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Fy,fragmentShader:Oy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Me(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let m=this.type;this.render=function(y,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===tf&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Is),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=y.length;B<H;B++){let q=y[B],V=q.shadow;if(V===void 0){Ht("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===vr){if(q.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Cn(s.x,s.y,{format:rs,type:ti,minFilter:mn,magFilter:mn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Li(s.x,s.y,Gn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=hi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fe,V.map.depthTexture.magFilter=Fe}else q.isPointLight?(V.map=new Na(s.x),V.map.depthTexture=new ra(s.x,Kn)):(V.map=new Cn(s.x,s.y),V.map.depthTexture=new Li(s.x,s.y,Kn)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=hi,this.type===Cs?(V.map.depthTexture.compareFunction=X?qh:$h,V.map.depthTexture.minFilter=mn,V.map.depthTexture.magFilter=mn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fe,V.map.depthTexture.magFilter=Fe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,b);let ft=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let At=0;At<tt;At++){let Jt=V.getCamera(At);if(q.isPointLight){let Y=V.camera,vt=V.matrix,Rt=q.distance||Y.far;Rt!==Y.far&&(Y.far=Rt,Y.updateProjectionMatrix()),La.setFromMatrixPosition(q.matrixWorld),Y.position.copy(La),cu.copy(Y.position),cu.add(By[At]),Y.up.copy(zy[At]),Y.lookAt(cu),Y.updateMatrixWorld(),vt.makeTranslation(-La.x,-La.y,-La.z),hp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(hp,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,At),i.clear();else{At===0&&(i.setRenderTarget(V.map),i.clear());let Y=V.getViewport(At);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=V.getFrustum(At),S(x,b,Jt,q,ft,this.type)}V.isPointLightShadow!==!0&&this.type===vr&&v(V,b),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,C,D)};function v(y,x){let b=t.update(_);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Cn(s.x,s.y,{format:rs,type:ti}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function M(y,x,b,I){let C=null,D=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=C.uuid,F=x.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let H=B[F];H===void 0&&(H=C.clone(),B[F]=H,x.addEventListener("dispose",A)),C=H}if(C.visible=x.visible,C.wireframe=x.wireframe,I===vr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=b}return C}function S(y,x,b,I,C,D){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===vr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let B=t.update(y),H=y.material;if(Array.isArray(H)){let q=B.groups;for(let V=0,K=q.length;V<K;V++){let X=q[V],tt=H[X.materialIndex];if(tt&&tt.visible){let ft=M(y,tt,I,D);y.onBeforeShadow(i,y,x,b,B,ft,X),i.renderBufferDirect(b,null,B,ft,y,X),y.onAfterShadow(i,y,x,b,B,ft,X)}}}else if(H.visible){let q=M(y,H,I,D);y.onBeforeShadow(i,y,x,b,B,q,null),i.renderBufferDirect(b,null,B,q,y,null),y.onAfterShadow(i,y,x,b,B,q,null)}}let F=y.children;for(let B=0,H=F.length;B<H;B++)S(F[B],x,b,I,C,D)}function A(y){y.target.removeEventListener("dispose",A);for(let b in c){let I=c[b],C=y.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Gy(i,t){function e(){let P=!1,$=new Ce,nt=null,rt=new Ce(0,0,0,0);return{setMask:function(xt){nt!==xt&&!P&&(i.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){P=xt},setClear:function(xt,Mt,Vt,it,Qt){Qt===!0&&(xt*=it,Mt*=it,Vt*=it),$.set(xt,Mt,Vt,it),rt.equals($)===!1&&(i.clearColor(xt,Mt,Vt,it),rt.copy($))},reset:function(){P=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,nt=null,rt=null,xt=null;return{setReversed:function(Mt){if($!==Mt){let Vt=t.get("EXT_clip_control");Mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),$=Mt;let it=xt;xt=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(Mt){Mt?yt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!P&&(i.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if($&&(Mt=Uf[Mt]),rt!==Mt){switch(Mt){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=Mt}},setLocked:function(Mt){P=Mt},setClear:function(Mt){xt!==Mt&&(xt=Mt,$&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){P=!1,nt=null,rt=null,xt=null,$=!1}}}function s(){let P=!1,$=null,nt=null,rt=null,xt=null,Mt=null,Vt=null,it=null,Qt=null;return{setTest:function(Dt){P||(Dt?yt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Dt){$!==Dt&&!P&&(i.stencilMask(Dt),$=Dt)},setFunc:function(Dt,St,Kt){(nt!==Dt||rt!==St||xt!==Kt)&&(i.stencilFunc(Dt,St,Kt),nt=Dt,rt=St,xt=Kt)},setOp:function(Dt,St,Kt){(Mt!==Dt||Vt!==St||it!==Kt)&&(i.stencilOp(Dt,St,Kt),Mt=Dt,Vt=St,it=Kt)},setLocked:function(Dt){P=Dt},setClear:function(Dt){Qt!==Dt&&(i.clearStencil(Dt),Qt=Dt)},reset:function(){P=!1,$=null,nt=null,rt=null,xt=null,Mt=null,Vt=null,it=null,Qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],_=null,p=!1,m=null,v=null,M=null,S=null,A=null,y=null,x=null,b=new qt(0,0,0),I=0,C=!1,D=null,O=null,F=null,B=null,H=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=K>=2);let tt=null,ft={},At=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),Y=new Ce().fromArray(At),vt=new Ce().fromArray(Jt);function Rt(P,$,nt,rt){let xt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(P,Mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<nt;Vt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D($+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Mt}let Ft={};Ft[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(ar),_t(!1),jt(wh),yt(i.CULL_FACE),lt(Is);function yt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ot(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Pe(P,$){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[P]===$?!1:(i.bindFramebuffer(P,$),u[P]=$,!0)}function Bt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function ne(P,$){let nt=g,rt=!1;if(P){nt=d.get($),nt===void 0&&(nt=[],d.set($,nt));let xt=P.textures;if(nt.length!==xt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Vt=xt.length;Mt<Vt;Mt++)nt[Mt]=i.COLOR_ATTACHMENT0+Mt;nt.length=xt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function pe(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let Q={[Ps]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};Q[rf]=i.MIN,Q[af]=i.MAX;let ut={[of]:i.ZERO,[lf]:i.ONE,[cf]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(P,$,nt,rt,xt,Mt,Vt,it,Qt,Dt){if(P===Is){p===!0&&(Ot(i.BLEND),p=!1);return}if(p===!1&&(yt(i.BLEND),p=!0),P!==ef){if(P!==m||Dt!==C){if((v!==Ps||A!==Ps)&&(i.blendEquation(i.FUNC_ADD),v=Ps,A=Ps),Dt)switch(P){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",P);break}else switch(P){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",P);break}M=null,S=null,y=null,x=null,b.set(0,0,0),I=0,m=P,C=Dt}return}xt=xt||$,Mt=Mt||nt,Vt=Vt||rt,($!==v||xt!==A)&&(i.blendEquationSeparate(Q[$],Q[xt]),v=$,A=xt),(nt!==M||rt!==S||Mt!==y||Vt!==x)&&(i.blendFuncSeparate(ut[nt],ut[rt],ut[Mt],ut[Vt]),M=nt,S=rt,y=Mt,x=Vt),(it.equals(b)===!1||Qt!==I)&&(i.blendColor(it.r,it.g,it.b,Qt),b.copy(it),I=Qt),m=P,C=!1}function Et(P,$){P.side===bn?Ot(i.CULL_FACE):yt(i.CULL_FACE);let nt=P.side===xn;$&&(nt=!nt),_t(nt),P.blending===yr&&P.transparent===!1?lt(Is):lt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function jt(P){P!==Qd?(yt(i.CULL_FACE),P!==O&&(P===wh?i.cullFace(i.BACK):P===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),O=P}function Nt(P){P!==F&&(V&&i.lineWidth(P),F=P)}function ie(P,$,nt){P?(yt(i.POLYGON_OFFSET_FILL),(B!==$||H!==nt)&&(B=$,H=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):Ot(i.POLYGON_OFFSET_FILL)}function le(P){P?yt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function xe(P){P===void 0&&(P=i.TEXTURE0+q-1),tt!==P&&(i.activeTexture(P),tt=P)}function U(P,$,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+q-1:nt=tt);let rt=ft[nt];rt===void 0&&(rt={type:void 0,texture:void 0},ft[nt]=rt),(rt.type!==P||rt.texture!==$)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(P,$||Ft[P]),rt.type=P,rt.texture=$)}function Ve(){let P=ft[tt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function ct(){try{i.texSubImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function z(){try{i.texImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function et(){try{i.texImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function j(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function ht(P,$){f[P]!==$&&(i.pixelStorei(P,$),f[P]=$)}function pt(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function Z(P){vt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),vt.copy(P))}function J(P,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let rt=nt.get(P);rt===void 0&&(rt=i.getUniformBlockIndex($,P.name),i.uniformBlockBinding($,rt,rt),nt.set(P,rt))}function dt(P,$,nt){let xt=c.get($).get(P);l[xt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,nt),l[xt]=nt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,ft={},u={},l={},d=new WeakMap,g=[],_=null,p=!1,m=null,v=null,M=null,S=null,A=null,y=null,x=null,b=new qt(0,0,0),I=0,C=!1,D=null,O=null,F=null,B=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ot,bindFramebuffer:Pe,getBoundFramebuffer:Bt,drawBuffers:ne,useProgram:pe,setBlending:lt,setMaterial:Et,setFlipSided:_t,setCullFace:jt,setLineWidth:Nt,setPolygonOffset:ie,setScissorTest:le,activeTexture:xe,bindTexture:U,unbindTexture:Ve,compressedTexImage2D:se,compressedTexImage3D:Ae,texImage2D:z,texImage3D:et,pixelStorei:ht,getParameter:j,updateUBOMapping:J,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:w,texSubImage2D:ct,texSubImage3D:Oe,compressedTexSubImage2D:zt,compressedTexSubImage3D:$t,scissor:pt,viewport:Z,reset:Ct}}function Vy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return p?new OffscreenCanvas(R,w):Qr("canvas")}function v(R,w,z){let et=1,j=$t(R);if((j.width>z||j.height>z)&&(et=z/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ht=Math.floor(et*j.width),pt=Math.floor(et*j.height);u===void 0&&(u=m(ht,pt));let Z=w?m(ht,pt):u;return Z.width=ht,Z.height=pt,Z.getContext("2d").drawImage(R,0,0,ht,pt),Ht("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ht+"x"+pt+")."),Z}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function M(R){return R.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,w,z,et,j,ht=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;et&&(pt=t.get("EXT_texture_norm16"),pt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&pt&&(Z=pt.R16_EXT),z===i.SHORT&&pt&&(Z=pt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),w===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&pt&&(Z=pt.RG16_EXT),z===i.SHORT&&pt&&(Z=pt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(z===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGB16_EXT),z===i.SHORT&&pt&&(Z=pt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let J=ht?jr:he.getTransfer(j);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=J===be?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGBA16_EXT),z===i.SHORT&&pt&&(Z=pt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(R,w){let z;return R?w===null||w===Kn||w===Ds?z=i.DEPTH24_STENCIL8:w===Gn?z=i.DEPTH32F_STENCIL8:w===Sr&&(z=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Kn||w===Ds?z=i.DEPTH_COMPONENT24:w===Gn?z=i.DEPTH_COMPONENT32F:w===Sr&&(z=i.DEPTH_COMPONENT16),z}function b(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==mn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function I(R){let w=new WeakRef(R);n.get(R).__ref=w,g.add(w),_.register(R,w,w)}function C(R){let w=n.get(R).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function D(R){F(R.target)}function O(R){B(R.target)}function F(R){R.removeEventListener("dispose",D),C(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function B(R){R.removeEventListener("dispose",O),C(R),K(R)}function H(){for(let R of g){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):F(w))}g.clear(),f.clear()}function q(R){let w=n.get(R);if(w.__webglInit===void 0)return;let z=R.source,et=d.get(z);if(et){let j=et[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(R),Object.keys(et).length===0&&d.delete(z)}n.remove(R)}function V(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let z=R.source,et=d.get(z);delete et[w.__cacheKey],a.memory.textures--}function K(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&F(z),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let ht=0;ht<w.__webglFramebuffer[j].length;ht++)i.deleteFramebuffer(w.__webglFramebuffer[j][ht]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=R.textures;for(let j=0,ht=et.length;j<ht;j++){let pt=n.get(et[j]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(R)}let X=0;function tt(){X=0}function ft(){return X}function At(R){X=R}function Jt(){let R=X;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function Y(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function vt(R,w){let z=n.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let et=R.image;if(et===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(z,R,w);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function Rt(R,w){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){lt(z,R,w);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function Ft(R,w){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){lt(z,R,w);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function yt(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Et(z,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}let Ot={[zo]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},Pe={[Fe]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[Bh]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Sf]:i.LINEAR_MIPMAP_NEAREST,[Ls]:i.LINEAR_MIPMAP_LINEAR},Bt={[Af]:i.NEVER,[Yh]:i.ALWAYS,[Ef]:i.LESS,[$h]:i.LEQUAL,[Rf]:i.EQUAL,[qh]:i.GEQUAL,[Cf]:i.GREATER,[If]:i.NOTEQUAL};function ne(R,w){let z=w.magFilter,et=w.minFilter;if(w.type===Gn&&w.format!==hi&&w.format!==mi&&t.has("OES_texture_float_linear")===!1&&((z!==Fe||et!==Fe&&et!==gl)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Fe,et=et!==Fe&&et!==mn&&w.mipmaps.length>0?gl:Fe),i.texParameteri(R,i.TEXTURE_WRAP_S,Ot[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ot[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ot[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Pe[z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Pe[et]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fe||w.minFilter!==Bh&&w.minFilter!==Ls||w.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function pe(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",D),I(w));let et=w.source,j=d.get(et);j===void 0&&(j={},d.set(et,j));let ht=Y(w);if(ht!==R.__cacheKey){j[ht]===void 0&&(j[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[ht].usedTimes++;let pt=j[R.__cacheKey];pt!==void 0&&(j[R.__cacheKey].usedTimes--,pt.usedTimes===0&&V(w)),R.__cacheKey=ht,R.__webglTexture=j[ht].texture}return z}function Q(R,w,z){return Math.floor(Math.floor(R/z)/w)}function ut(R,w,z,et){let ht=R.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,z,et,w.data);else{ht.sort((Ct,P)=>Ct.start-P.start);let pt=0;for(let Ct=1;Ct<ht.length;Ct++){let P=ht[pt],$=ht[Ct],nt=P.start+P.count,rt=Q($.start,w.width,4),xt=Q(P.start,w.width,4);$.start<=nt+1&&rt===xt&&Q($.start+$.count-1,w.width,4)===rt?P.count=Math.max(P.count,$.start+$.count-P.start):(++pt,ht[pt]=$)}ht.length=pt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ct=0,P=ht.length;Ct<P;Ct++){let $=ht[Ct],nt=Math.floor($.start/4),rt=Math.ceil($.count/4),xt=nt%w.width,Mt=Math.floor(nt/w.width),Vt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,xt,Mt,Vt,it,z,et,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function lt(R,w,z){let et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=i.TEXTURE_3D);let j=pe(R,w),ht=w.source;e.bindTexture(et,R.__webglTexture,i.TEXTURE0+z);let pt=n.get(ht);if(ht.version!==pt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let it=he.getPrimaries(he.workingColorSpace),Qt=w.colorSpace===Ni?null:he.getPrimaries(w.colorSpace),Dt=w.colorSpace===Ni||it===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let J=v(w.image,!1,s.maxTextureSize);J=zt(w,J);let dt=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),P=y(w.internalFormat,dt,Ct,w.normalized,w.colorSpace,w.isVideoTexture);ne(et,w);let $,nt=w.mipmaps,rt=w.isVideoTexture!==!0,xt=pt.__version===void 0||j===!0,Mt=ht.dataReady,Vt=b(w,J);if(w.isDepthTexture)P=x(w.format===mi,w.type),xt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,dt,Ct,null));else if(w.isDataTexture)if(nt.length>0){rt&&xt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,nt[0].width,nt[0].height);for(let it=0,Qt=nt.length;it<Qt;it++)$=nt[it],rt?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,dt,Ct,$.data):e.texImage2D(i.TEXTURE_2D,it,P,$.width,$.height,0,dt,Ct,$.data);w.generateMipmaps=!1}else rt?(xt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,J.width,J.height),Mt&&ut(w,J,dt,Ct)):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,dt,Ct,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,nt[0].width,nt[0].height,J.depth);for(let it=0,Qt=nt.length;it<Qt;it++)if($=nt[it],w.format!==ei)if(dt!==null)if(rt){if(Mt)if(w.layerUpdates.size>0){let Dt=nu($.width,$.height,w.format,w.type);for(let St of w.layerUpdates){let Kt=$.data.subarray(St*Dt/$.data.BYTES_PER_ELEMENT,(St+1)*Dt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,St,$.width,$.height,1,dt,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,dt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,P,$.width,$.height,J.depth,0,$.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,dt,Ct,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,P,$.width,$.height,J.depth,0,dt,Ct,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{rt&&xt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,nt[0].width,nt[0].height);for(let it=0,Qt=nt.length;it<Qt;it++)$=nt[it],w.format!==ei?dt!==null?rt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,dt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,it,P,$.width,$.height,0,$.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,dt,Ct,$.data):e.texImage2D(i.TEXTURE_2D,it,P,$.width,$.height,0,dt,Ct,$.data)}else if(w.isDataArrayTexture)if(rt){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,J.width,J.height,J.depth),Mt)if(w.layerUpdates.size>0){let it=nu(J.width,J.height,w.format,w.type);for(let Qt of w.layerUpdates){let Dt=J.data.subarray(Qt*it/J.data.BYTES_PER_ELEMENT,(Qt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,J.width,J.height,1,dt,Ct,Dt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,Ct,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,dt,Ct,J.data);else if(w.isData3DTexture)rt?(xt&&e.texStorage3D(i.TEXTURE_3D,Vt,P,J.width,J.height,J.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,Ct,J.data)):e.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,dt,Ct,J.data);else if(w.isFramebufferTexture){if(xt)if(rt)e.texStorage2D(i.TEXTURE_2D,Vt,P,J.width,J.height);else{let it=J.width,Qt=J.height;for(let Dt=0;Dt<Vt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,P,it,Qt,0,dt,Ct,null),it>>=1,Qt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),f.add(w),it.onpaint=Kt=>{let He=Kt.changedElements;for(let Xn of f)He.includes(Xn.image)&&(Xn.needsUpdate=!0)},it.requestPaint();return}let Qt;try{Qt=it.getElementImageDefaultSize(J)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;it.requestPaint();return}let Dt=Math.ceil(Qt.width),St=Math.ceil(Qt.height);if(Dt===0||St===0)return;(xt||R.__width!==Dt||R.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Dt,R.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Dt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&xt){let it=$t(nt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,P,it.width,it.height)}for(let it=0,Qt=nt.length;it<Qt;it++)$=nt[it],rt?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,dt,Ct,$):e.texImage2D(i.TEXTURE_2D,it,P,dt,Ct,$);w.generateMipmaps=!1}else if(rt){if(xt){let it=$t(J);e.texStorage2D(i.TEXTURE_2D,Vt,P,it.width,it.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Ct,J)}else e.texImage2D(i.TEXTURE_2D,0,P,dt,Ct,J);M(w)&&w.mipmapsAutoUpdate===!0&&S(et),pt.__version=ht.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Et(R,w,z){if(w.image.length!==6)return;let et=pe(R,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let ht=n.get(j);if(j.version!==ht.__version||et===!0){e.activeTexture(i.TEXTURE0+z);let pt=he.getPrimaries(he.workingColorSpace),Z=w.colorSpace===Ni?null:he.getPrimaries(w.colorSpace),J=w.colorSpace===Ni||pt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let dt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ct=w.image[0]&&w.image[0].isDataTexture,P=[];for(let St=0;St<6;St++)!dt&&!Ct?P[St]=v(w.image[St],!0,s.maxCubemapSize):P[St]=Ct?w.image[St].image:w.image[St],P[St]=zt(w,P[St]);let $=P[0],nt=r.convert(w.format,w.colorSpace),rt=r.convert(w.type),xt=y(w.internalFormat,nt,rt,w.normalized,w.colorSpace),Mt=w.isVideoTexture!==!0,Vt=ht.__version===void 0||et===!0,it=j.dataReady,Qt=b(w,$);ne(i.TEXTURE_CUBE_MAP,w);let Dt;if(w.isDepthTexture){if(xt=x(w.format===mi,w.type),Vt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,$.width,$.height,0,nt,rt,null)}else if(dt){Mt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,xt,$.width,$.height);for(let St=0;St<6;St++){Dt=P[St].mipmaps;for(let Kt=0;Kt<Dt.length;Kt++){let He=Dt[Kt];w.format!==ei?nt!==null?Mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,He.width,He.height,nt,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,xt,He.width,He.height,0,He.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,He.width,He.height,nt,rt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,xt,He.width,He.height,0,nt,rt,He.data)}}}else{if(Dt=w.mipmaps,Mt&&Vt){Dt.length>0&&Qt++;let St=$t(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,xt,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,P[St].width,P[St].height,nt,rt,P[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,P[St].width,P[St].height,0,nt,rt,P[St].data);for(let Kt=0;Kt<Dt.length;Kt++){let Xn=Dt[Kt].image[St].image;Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,Xn.width,Xn.height,nt,rt,Xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,xt,Xn.width,Xn.height,0,nt,rt,Xn.data)}}else{Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,rt,P[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,nt,rt,P[St]);for(let Kt=0;Kt<Dt.length;Kt++){let He=Dt[Kt];Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,nt,rt,He.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,xt,nt,rt,He.image[St])}}}M(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ht.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function _t(R,w,z,et,j,ht){let pt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=y(z.internalFormat,pt,Z,z.normalized,z.colorSpace),dt=n.get(w),Ct=n.get(z);if(Ct.__renderTarget=w,!dt.__hasExternalTextures){let P=Math.max(1,w.width>>ht),$=Math.max(1,w.height>>ht);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ht,J,P,$,w.depth,0,pt,Z,null):e.texImage2D(j,ht,J,P,$,0,pt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,Ct.__webglTexture,0,Ae(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,Ct.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(R,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let et=w.depthTexture,j=et&&et.isDepthTexture?et.type:null,ht=x(w.stencilBuffer,j),pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(w),ht,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(w),ht,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ht,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,R)}else{let et=w.textures;for(let j=0;j<et.length;j++){let ht=et[j],pt=r.convert(ht.format,ht.colorSpace),Z=r.convert(ht.type),J=y(ht.internalFormat,pt,Z,ht.normalized,ht.colorSpace);ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(w),J,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(w),J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(R,w,z){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let ht=et?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||ht.width!==w.width||ht.height!==w.height)&&(ht.width=w.width,ht.height=w.height,w.depthTexture.needsUpdate=!0),et?yt(w.depthTexture,0):vt(w.depthTexture,0);let pt=j.__webglTexture,Z=Ae(w),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,dt=w.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===hi)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,pt,0);else if(w.depthTexture.format===mi)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,dt,J,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(R){let w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=et}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)Nt(w.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?Nt(w.__webglFramebuffer[0],R,0):Nt(w.__webglFramebuffer,R,0);else if(z){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=i.createRenderbuffer(),jt(w.__webglDepthbuffer[et],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ht)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),jt(w.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(R,w,z){let et=n.get(R);w!==void 0&&_t(et.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ie(R)}function xe(R){let w=R.texture,z=n.get(R),et=n.get(w);R.addEventListener("dispose",O),I(R);let j=R.textures,ht=R.isWebGLCubeRenderTarget===!0,pt=j.length>1;if(pt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=w.version,a.memory.textures++),ht){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<w.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(pt)for(let Z=0,J=j.length;Z<J;Z++){let dt=n.get(j[Z]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let dt=r.convert(J.format,J.colorSpace),Ct=r.convert(J.type),P=y(J.internalFormat,dt,Ct,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),$=Ae(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ne(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)_t(z.__webglFramebuffer[Z][J],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else _t(z.__webglFramebuffer[Z],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Z=0,J=j.length;Z<J;Z++){let dt=j[Z],Ct=n.get(dt),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Ct.__webglTexture),ne(P,dt),_t(z.__webglFramebuffer,R,dt,i.COLOR_ATTACHMENT0+Z,P,0),M(dt)&&S(P)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),ne(Z,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)_t(z.__webglFramebuffer[J],R,w,i.COLOR_ATTACHMENT0,Z,J);else _t(z.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,Z,0);M(w)?S(Z):w.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ie(R)}function U(R){let w=R.textures;for(let z=0,et=w.length;z<et;z++){let j=w[z];if(M(j)&&j.mipmapsAutoUpdate===!0){let ht=A(R),pt=n.get(j).__webglTexture;e.bindTexture(ht,pt),S(ht),e.unbindTexture()}}}let Ve=[];function se(R){if(R.samples>0){if(ct(R)===!1){let w=R.textures,z=R.width,et=R.height,j=i.COLOR_BUFFER_BIT,ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(R),Z=w.length>1;if(Z)for(let dt=0;dt<w.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<w.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Ct=n.get(w[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,z,et,0,0,z,et,j,i.NEAREST),l===!0&&(Ve.length=0,Ve.push(i.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ve.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let dt=0;dt<w.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Ct=n.get(w[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ae(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Oe(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function zt(R,w){let z=R.colorSpace,et=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Jr&&z!==Ni&&(he.getTransfer(z)===be?(et!==ei||j!==wn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",z)),w}function $t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=tt,this.getTextureUnits=ft,this.setTextureUnits=At,this.setTexture2D=vt,this.setTexture2DArray=Rt,this.setTexture3D=Ft,this.setTextureCube=yt,this.rebindTextures=le,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ct,this.dispose=H}function Hy(i,t){function e(n,s=Ni){let r,a=he.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===kh)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Wh)return i.RGB;if(n===ei)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Xh)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Aa||n===Ea||n===Ra||n===Ca)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===wl||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ia||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Rl)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===jl||n===Pa||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fi({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new xa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new _u,m={},v=e.getContextAttributes(),M=null,S=null,A=[],y=[],x=new at,b=null,I=null,C=new on;C.viewport=new Ce;let D=new on;D.viewport=new Ce;let O=[C,D],F=new pl,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let vt=A[Y];return vt===void 0&&(vt=new ur,A[Y]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Y){let vt=A[Y];return vt===void 0&&(vt=new ur,A[Y]=vt),vt.getGripSpace()},this.getHand=function(Y){let vt=A[Y];return vt===void 0&&(vt=new ur,A[Y]=vt),vt.getHandSpace()};function q(Y){let vt=y.indexOf(Y.inputSource);if(vt===-1)return;let Rt=A[vt];Rt!==void 0&&(Rt.update(Y.inputSource,Y.frame,c||a),Rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<A.length;Y++){let vt=y[Y];vt!==null&&(y[Y]=null,A[Y].disconnect(vt))}B=null,H=null,p.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,S=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ft=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=v.stencil?mi:hi,Ft=v.stencil?Ds:Kn);let Ot={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Cn(u.textureWidth,u.textureHeight,{format:ei,type:wn,depthTexture:new Li(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Cn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Y){for(let vt=0;vt<Y.removed.length;vt++){let Rt=Y.removed[vt],Ft=y.indexOf(Rt);Ft>=0&&(y[Ft]=null,A[Ft].disconnect(Rt))}for(let vt=0;vt<Y.added.length;vt++){let Rt=Y.added[vt],Ft=y.indexOf(Rt);if(Ft===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=y.length){y.push(Rt),Ft=Ot;break}else if(y[Ot]===null){y[Ot]=Rt,Ft=Ot;break}if(Ft===-1)break}let yt=A[Ft];yt&&yt.connect(Rt)}}function X(Y,vt){vt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(vt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let vt=Y.near,Rt=Y.far;p.texture!==null&&(p.depthNear>0&&(vt=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),F.near=D.near=C.near=vt,F.far=D.far=C.far=Rt,(B!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,H=F.far),F.layers.mask=Y.layers.mask|6,C.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let Ft=Y.parent,yt=F.cameras;X(F,Ft);for(let Ot=0;Ot<yt.length;Ot++)X(yt[Ot],Ft);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,F,Ft)};function tt(Y,vt,Rt){Rt===null?Y.matrix.copy(vt.matrixWorld):(Y.matrix.copy(Rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(vt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(vt.projectionMatrix),Y.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return m[Y]};let ft=null;function At(Y,vt){if(h=vt.getViewerPose(c||a),g=vt,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Ft=!1;Rt.length!==F.cameras.length&&(F.cameras.length=0,Ft=!0);for(let Bt=0;Bt<Rt.length;Bt++){let ne=Rt[Bt],pe=null;if(d!==null)pe=d.getViewport(ne);else{let ut=f.getViewSubImage(u,ne);pe=ut.viewport,Bt===0&&(t.setRenderTargetTextures(S,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(S))}let Q=O[Bt];Q===void 0&&(Q=new on,Q.layers.enable(Bt),Q.viewport=new Ce,O[Bt]=Q),Q.matrix.fromArray(ne.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ne.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(pe.x,pe.y,pe.width,pe.height),Bt===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ft===!0&&F.cameras.push(Q)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Bt=f.getDepthInformation(Rt[0]);Bt&&Bt.isValid&&Bt.texture&&p.init(Bt,s.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Bt=0;Bt<Rt.length;Bt++){let ne=Rt[Bt].camera;if(ne){let pe=m[ne];pe||(pe=new aa,m[ne]=pe);let Q=f.getCameraImage(ne);pe.sourceTexture=Q}}}}for(let Rt=0;Rt<A.length;Rt++){let Ft=y[Rt],yt=A[Rt];Ft!==null&&yt!==void 0&&yt.update(Ft,vt,c||a)}ft&&ft(Y,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Jt=new up;Jt.setAnimationLoop(At),this.setAnimationLoop=function(Y){ft=Y},this.dispose=function(){}}},$y=new me,Mp=new Xt;Mp.set(-1,0,0,0,1,0,0,0,1);function qy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Kh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,S=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4($y.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yy(i,t,e,n){let s={},r={};function a(v,M){let S=M.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,M){let S=s[v.id];S===void 0&&(g(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));let A=M.program;n.updateUBOMapping(v,A);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let M=i.createBuffer(),S=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],S=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,x=S.length;y<x;y++){let b=S[y];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],y,I,A);else h(b,y,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,S,A){if(u(v,M,S,A)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let C=x[I],D=_(C,!0);f(C,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function f(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function u(v,M,S,A){let y=v.value,x=M+"_"+S;if(Array.isArray(y)){A[x]===void 0&&(A[x]=[]);let b=A[x],I=!1;for(let C=0;C<y.length;C++)d(y[C],b,C)===!0&&(I=!0);return I}return d(y,A,x)}function d(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{let A=M[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let M=v.uniforms,S=0,A=16;for(let x=0,b=M.length;x<b;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,D=I.length;C<D;C++){let O=I[C],F=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(M[x])||Array.isArray(O.value),H=S;for(let V=0,K=F.length;V<K;V++){let X=F[V],tt=_(X,B),ft=S%A,At=ft%tt.boundary,Jt=ft+At;S+=At,Jt!==0&&A-Jt<tt.storage&&(S+=A-Jt),V===0&&(H=S),S+=tt.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((S-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let y=S%A;return y>0&&(S+=A-y),v.__size=S,v.__cache={},this}function _(v,M){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Jy(){return gi===null&&(gi=new $o(Zy,16,16,rs,ti),gi.name="DFG_LUT",gi.minFilter=mn,gi.magFilter=mn,gi.wrapS=li,gi.wrapT=li,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Ua=class{constructor(t={}){let{canvas:e=Lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=wn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=d,p=new Set([Sl,Ml,yl]),m=new Set([wn,Kn,Sr,Ds,xl,vl]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,y=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,O=null,F=null,B=null,H=null;this._outputColorSpace=an;let q=0,V=0,K=null,X=-1,tt=null,ft=new Ce,At=new Ce,Jt=null,Y=new qt(0),vt=0,Rt=e.width,Ft=e.height,yt=1,Ot=null,Pe=null,Bt=new Ce(0,0,Rt,Ft),ne=new Ce(0,0,Rt,Ft),pe=!1,Q=new ji,ut=new qo,lt=!1,Et=!1,_t=new me,jt=new L,Nt=new Ce,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function xe(){return K===null?yt:1}let U=n;function Ve(T,N){return e.getContext(T,N)}let se,Ae,ct,Oe,zt,$t,R,w,z,et,j,ht,pt,Z,J,dt,Ct,P,$,nt,rt,xt,Mt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let N="webgl2";if(U=Ve(N,T),U===null)throw Ve(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),kt("WebGLRenderer: "+T.message),T}function Vt(){se=new ov(U),se.init(),rt=new Hy(U,se),Ae=new Jx(U,se,t,rt),ct=new Gy(U,se),Ae.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),F=U.createFramebuffer(),B=U.createFramebuffer(),H=U.createFramebuffer(),Oe=new hv(U),zt=new Ey,$t=new Vy(U,se,ct,zt,Ae,rt,Oe),R=new av(C),w=new cg(U),xt=new Yx(U,w),z=new lv(U,w,Oe,xt),et=new dv(U,z,w,xt,Oe),P=new uv(U,Ae,$t),J=new jx(zt),j=new Ay(C,R,se,Ae,xt,J),ht=new qy(C,zt),pt=new Cy,Z=new Uy(se),Ct=new qx(C,R,ct,et,g,l),dt=new ky(C,et,Ae),Mt=new Yy(U,Oe,Ae,ct),$=new Zx(U,se,Oe),nt=new cv(U,se,Oe),Oe.programs=j.programs,C.capabilities=Ae,C.extensions=se,C.properties=zt,C.renderLists=pt,C.shadowMap=dt,C.state=ct,C.info=Oe}_!==wn&&(I=new pv(_,e.width,e.height,o,s,r));let it=new xu(C,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(T){T===void 0||T===yt||(yt=T,this.setSize(Rt,Ft,!1))},this.getSize=function(T){return T.set(Rt,Ft)},this.setSize=function(T,N,W=!0){if(it.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=T,Ft=N,e.width=Math.floor(T*yt),e.height=Math.floor(N*yt),W===!0&&(e.style.width=T+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Rt*yt,Ft*yt).floor()},this.setDrawingBufferSize=function(T,N,W){Rt=T,Ft=N,yt=W,e.width=Math.floor(T*W),e.height=Math.floor(N*W),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(_===wn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ft)},this.getViewport=function(T){return T.copy(Bt)},this.setViewport=function(T,N,W,k){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,N,W,k),ct.viewport(ft.copy(Bt).multiplyScalar(xe()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,N,W,k){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,N,W,k),ct.scissor(At.copy(ne).multiplyScalar(xe()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(T){ct.setScissorTest(pe=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,W=!0){let k=0;if(T){let G=!1;if(K!==null){let mt=K.texture.format;G=p.has(mt)}if(G){let mt=K.texture.type,It=m.has(mt),gt=Ct.getClearColor(),wt=Ct.getClearAlpha(),Ut=gt.r,Wt=gt.g,ce=gt.b;It?(v[0]=Ut,v[1]=Wt,v[2]=ce,v[3]=wt,U.clearBufferuiv(U.COLOR,0,v)):(M[0]=Ut,M[1]=Wt,M[2]=ce,M[3]=wt,U.clearBufferiv(U.COLOR,0,M))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),Ct.dispose(),pt.dispose(),Z.dispose(),$t.dispose(),zt.dispose(),R.dispose(),et.dispose(),z.dispose(),xt.dispose(),Mt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",ad),it.removeEventListener("sessionend",od),ds.stop()};function Qt(T){T.preventDefault(),Jh("WebGLRenderer: Context Lost."),D=!0}function Dt(){Jh("WebGLRenderer: Context Restored."),D=!1;let T=Oe.autoReset,N=dt.enabled,W=dt.autoUpdate,k=dt.needsUpdate,G=dt.type;Vt(),Oe.autoReset=T,dt.enabled=N,dt.autoUpdate=W,dt.needsUpdate=k,dt.type=G}function St(T){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Kt(T){let N=T.target;N.removeEventListener("dispose",Kt),He(N)}function He(T){Xn(T),zt.remove(T)}function Xn(T){let N=zt.get(T).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,k,G,mt){N===null&&(N=ie);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=Ym(T,N,W,k,G);ct.setMaterial(k,It);let wt=W.index,Ut=1;if(k.wireframe===!0){if(wt=z.getWireframeAttribute(W),wt===void 0)return;Ut=2}let Wt=W.drawRange,ce=W.attributes.position,Lt=Wt.start*Ut,re=(Wt.start+Wt.count)*Ut;mt!==null&&(Lt=Math.max(Lt,mt.start*Ut),re=Math.min(re,(mt.start+mt.count)*Ut)),wt!==null?(Lt=Math.max(Lt,0),re=Math.min(re,wt.count)):ce!=null&&(Lt=Math.max(Lt,0),re=Math.min(re,ce.count));let Be=re-Lt;if(Be<0||Be===1/0)return;xt.setup(G,k,gt,W,wt);let Re,Ee=$;if(wt!==null&&(Re=w.get(wt),Ee=nt,Ee.setIndex(Re)),G.isMesh)k.wireframe===!0?(ct.setLineWidth(k.wireframeLinewidth*xe()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(G.isLine){let en=k.linewidth;en===void 0&&(en=1),ct.setLineWidth(en*xe()),G.isLineSegments?Ee.setMode(U.LINES):G.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else G.isPoints?Ee.setMode(U.POINTS):G.isSprite&&Ee.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let en=G._multiDrawStarts,Pt=G._multiDrawCounts,fn=G._multiDrawCount,ye=wt?w.get(wt).bytesPerElement:1,fs=zt.get(k).currentProgram.getUniforms();for(let nn=0;nn<fn;nn++)fs.setValue(U,"_gl_DrawID",nn),Ee.render(en[nn]/ye,Pt[nn])}else if(G.isInstancedMesh)Ee.renderInstances(Lt,Be,G.count);else if(W.isInstancedBufferGeometry){let en=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pt=Math.min(W.instanceCount,en);Ee.renderInstances(Lt,Be,Pt)}else Ee.render(Lt,Be)};function rd(T,N,W,k){O!==null&&T.isNodeMaterial&&O.setObject(k,T),lt===!0&&J.setState(T,W,!1),T.transparent===!0&&T.side===bn&&T.forceSinglePass===!1?(T.side=xn,T.needsUpdate=!0,Gr(T,N,k),T.side=is,T.needsUpdate=!0,Gr(T,N,k),T.side=bn):Gr(T,N,k)}this.compile=function(T,N,W=null){W===null&&(W=T),O!==null&&O.renderStart(T,N,W),y=Z.get(W),y.init(N),b.push(y),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),T!==W&&T.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(y.pushLight(G),G.castShadow&&y.pushShadow(G))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),Et=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Et),lt===!0&&J.setGlobalState(this.clippingPlanes,N),O!==null&&dt.render(y.state.shadowsArray,W,N);let k=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let It=0;It<mt.length;It++){let gt=mt[It];rd(gt,W,N,G),k.add(gt)}else rd(mt,W,N,G),k.add(mt)}),y=b.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(T,N,W=null){let k=this.compile(T,N,W);return new Promise(G=>{function mt(){if(k.forEach(function(It){let wt=zt.get(It).currentProgram;(wt===void 0||wt.isReady())&&k.delete(It)}),k.size===0){G(T);return}setTimeout(mt,10)}se.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Fc=null;function $m(T){Fc&&Fc(T)}function ad(){ds.stop()}function od(){ds.start()}let ds=new up;ds.setAnimationLoop($m),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(T){Fc=T,it.setAnimationLoop(T),T===null?ds.stop():ds.start()},it.addEventListener("sessionstart",ad),it.addEventListener("sessionend",od),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(T,N);let W=it.enabled===!0&&it.isPresenting===!0,k=I!==null&&(K===null||W)&&I.begin(C,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,N,K),y=Z.get(T,b.length),y.init(N),y.state.textureUnits=$t.getTextureUnits(),b.push(y),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ut.setFromArrayCamera(N):Q.setFromProjectionMatrix(_t,kn,N.reversedDepth),Et=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Et),A=pt.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&Oc(It,N,-1/0,C.sortObjects)}Oc(T,N,0,C.sortObjects),A.finish(),O!==null&&O.updateLights(y.state.lightsArray),C.sortObjects===!0&&A.sort(Ot,Pe),le=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,le&&Ct.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),lt===!0&&J.beginShadows();let G=y.state.shadowsArray;if(dt.render(G,T,N),lt===!0&&J.endShadows(),(k&&I.hasRenderPass())===!1){let It=A.opaque,gt=A.transmissive;if(y.setupLights(),N.isArrayCamera){let wt=N.cameras;if(gt.length>0)for(let Ut=0,Wt=wt.length;Ut<Wt;Ut++){let ce=wt[Ut];cd(It,gt,T,ce)}le&&Ct.render(T);for(let Ut=0,Wt=wt.length;Ut<Wt;Ut++){let ce=wt[Ut];ld(A,T,ce,ce.viewport)}}else gt.length>0&&cd(It,gt,T,N),le&&Ct.render(T),ld(A,T,N)}K!==null&&V===0&&($t.updateMultisampleRenderTarget(K),$t.updateRenderTargetMipmap(K)),k&&I.end(C),T.isScene===!0&&T.onAfterRender(C,T,N),xt.resetDefaultState(),X=-1,tt=null,b.pop(),b.length>0?(y=b[b.length-1],$t.setTextureUnits(y.state.textureUnits),lt===!0&&J.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function Oc(T,N,W,k){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let It=N.isArrayCamera?ut:Q;if(!T.frustumCulled||T.intersectsFrustum(It)){k&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let gt=et.update(T),wt=T.material;wt.visible&&A.push(T,gt,wt,W,Nt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let It=N.isArrayCamera?ut:Q;if(!T.frustumCulled||T.intersectsFrustum(It)){let gt=et.update(T),wt=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Nt.copy(gt.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(wt)){let Ut=gt.groups;for(let Wt=0,ce=Ut.length;Wt<ce;Wt++){let Lt=Ut[Wt],re=wt[Lt.materialIndex];re&&re.visible&&A.push(T,gt,re,W,Nt.z,Lt,N)}}else wt.visible&&A.push(T,gt,wt,W,Nt.z,null,N)}}}let mt=T.children;for(let It=0,gt=mt.length;It<gt;It++)Oc(mt[It],N,W,k)}function ld(T,N,W,k){let{opaque:G,transmissive:mt,transparent:It}=T;y.setupLightsView(W),lt===!0&&J.setGlobalState(C.clippingPlanes,W),k&&ct.viewport(ft.copy(k)),G.length>0&&Qa(G,N,W),mt.length>0&&Qa(mt,N,W),It.length>0&&Qa(It,N,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function cd(T,N,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[k.id]===void 0){let Lt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[k.id]=new Cn(1,1,{generateMipmaps:!0,type:Lt?ti:wn,minFilter:Ls,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let mt=y.state.transmissionRenderTarget[k.id],It=k.viewport||ft;mt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),wt=C.getActiveCubeFace(),Ut=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(Y),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),le&&Ct.render(W);let Wt=C.toneMapping;C.toneMapping=pi;let ce=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),y.setupLightsView(k),lt===!0&&J.setGlobalState(C.clippingPlanes,k),Qa(T,W,k),$t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let re=0,Be=N.length;re<Be;re++){let Re=N[re],{object:Ee,geometry:en,material:Pt,group:fn}=Re;if(Pt.side===bn&&Ee.layers.test(k.layers)){let ye=Pt.side;Pt.side=xn,Pt.needsUpdate=!0,hd(Ee,W,k,en,Pt,fn),Pt.side=ye,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&($t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt))}C.setRenderTarget(gt,wt,Ut),C.setClearColor(Y,vt),ce!==void 0&&(k.viewport=ce),C.toneMapping=Wt}function Qa(T,N,W){let k=N.isScene===!0?N.overrideMaterial:null;for(let G=0,mt=T.length;G<mt;G++){let It=T[G],{object:gt,geometry:wt,group:Ut}=It,Wt=It.material;Wt.allowOverride===!0&&k!==null&&(Wt=k),gt.layers.test(W.layers)&&hd(gt,N,W,wt,Wt,Ut)}}function hd(T,N,W,k,G,mt){O!==null&&G.isNodeMaterial&&O.setObject(T,G),T.onBeforeRender(C,N,W,k,G,mt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(C,N,W,k,T,mt),G.transparent===!0&&G.side===bn&&G.forceSinglePass===!1?(G.side=xn,G.needsUpdate=!0,C.renderBufferDirect(W,N,k,G,T,mt),G.side=is,G.needsUpdate=!0,C.renderBufferDirect(W,N,k,G,T,mt),G.side=bn):C.renderBufferDirect(W,N,k,G,T,mt),T.onAfterRender(C,N,W,k,G,mt)}function ud(T){let N=0;for(let W of T)W.texture!==null&&N++;return N}function Gr(T,N,W){N.isScene!==!0&&(N=ie);let k=zt.get(T),G=y.state.lights,mt=y.state.shadowsArray,It=G.state.version,gt=j.getParameters(T,G.state,mt,N,W,y.state.lightProbeGridArray),wt=j.getProgramCacheKey(gt),Ut=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Wt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=R.get(T.envMap||k.environment,Wt),k.envMapRotation=k.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Kt),Ut=new Map,k.programs=Ut,k.programVariants=new Map);let ce=Ut.get(wt);if(ce!==void 0){if(k.currentProgram===ce&&k.lightsStateVersion===It)return fd(T,gt),ce}else gt.uniforms=j.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,W,gt),T.onBeforeCompile(gt,C),ce=j.acquireProgram(gt,wt),Ut.set(wt,ce),k.uniforms=gt.uniforms;let Lt=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=J.uniform),fd(T,gt),k.needsLights=Jm(T),k.lightsStateVersion=It,k.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.sunLights.value=G.state.sun,Lt.sunLightShadows.value=G.state.sunShadow,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.sunShadowMatrix.value=G.state.sunShadowMatrix,Lt.sunShadowCascade.value=G.state.sunShadowCascade,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=ud(y.state.lightProbeGridArray),k.currentProgram=ce,k.uniformsList=null,ce}function qm(T,N,W,k,G){let mt=zt.get(T),It=mt.currentProgram.id+","+k+","+G,gt=mt.programVariants.get(It);return gt===void 0?(gt=Gr(T,N,W),mt.programVariants.set(It,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=k,mt.toneMapping=G),gt}function dd(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=wr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function fd(T,N){let W=zt.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Ym(T,N,W,k,G){N.isScene!==!0&&(N=ie),$t.resetTextureUnits();let mt=N.fog,It=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,gt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:he.workingColorSpace,wt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ut=R.get(k.envMap||It,wt),Wt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ce=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Lt=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,Be=!!W.morphAttributes.color,Re=pi;k.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=C.toneMapping);let Ee=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,en=Ee!==void 0?Ee.length:0,Pt=zt.get(k),fn=y.state.lights;if(lt===!0&&(Et===!0||T!==tt)){let Le=T===tt&&k.id===X;J.setState(k,T,Le)}let ye=!1,fs=!1;k.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==fn.state.version||G.isBatchedMesh&&Pt.batching===!1||!G.isBatchedMesh&&Pt.batching===!0||G.isBatchedMesh&&Pt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pt.instancing===!1||!G.isInstancedMesh&&Pt.instancing===!0||G.isSkinnedMesh&&Pt.skinning===!1||!G.isSkinnedMesh&&Pt.skinning===!0||G.isInstancedMesh&&Pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pt.instancingMorph===!1&&G.morphTexture!==null||Pt.envMap!==Ut||k.fog===!0&&Pt.fog!==mt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==J.numPlanes||Pt.numIntersection!==J.numIntersection)||Pt.vertexAlphas!==Wt||Pt.vertexTangents!==ce||Pt.morphTargets!==Lt||Pt.morphNormals!==re||Pt.morphColors!==Be||Pt.morphTargetsCount!==en||Pt.numLightProbeGrids!==ud(y.state.lightProbeGridArray)?ye=!0:(Pt.outputColorSpace!==gt||Pt.toneMapping!==Re)&&(fs=!0):(ye=!0,Pt.__version=k.version);let nn=Pt.currentProgram;(ye===!0||fs===!0)&&(nn=fs===!0?qm(k,N,G,gt,Re):Gr(k,N,G),O&&k.isNodeMaterial&&O.onUpdateProgram(k,nn,Pt));let Ka=!1,Wi=!1,ps=!1,ge=nn.getUniforms(),Je=Pt.uniforms;if(ct.useProgram(nn.program)&&(Ka=!0,Wi=!0,ps=!0),k.id!==X&&(X=k.id,Wi=!0),Ka||tt!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(U,"projectionMatrix",T.projectionMatrix),ge.setValue(U,"viewMatrix",T.matrixWorldInverse);let qe=ge.map.cameraPosition;qe!==void 0&&qe.setValue(U,jt.setFromMatrixPosition(T.matrixWorld)),Ae.logarithmicDepthBuffer&&ge.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ge.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),tt!==T&&(tt=T,Wi=!0,ps=!0)}if(Pt.needsLights&&(fn.state.sunShadowMap.length>0&&ge.setValue(U,"sunShadowMap",fn.state.sunShadowMap,$t),fn.state.directionalShadowMap.length>0&&ge.setValue(U,"directionalShadowMap",fn.state.directionalShadowMap,$t),fn.state.spotShadowMap.length>0&&ge.setValue(U,"spotShadowMap",fn.state.spotShadowMap,$t),fn.state.pointShadowMap.length>0&&ge.setValue(U,"pointShadowMap",fn.state.pointShadowMap,$t)),G.isSkinnedMesh){ge.setOptional(U,G,"bindMatrix"),ge.setOptional(U,G,"bindMatrixInverse");let Le=G.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ge.setValue(U,"boneTexture",Le.boneTexture,$t))}G.isBatchedMesh&&(ge.setOptional(U,G,"batchingTexture"),ge.setValue(U,"batchingTexture",G._matricesTexture,$t),ge.setOptional(U,G,"batchingIdTexture"),ge.setValue(U,"batchingIdTexture",G._indirectTexture,$t),ge.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ge.setValue(U,"batchingColorTexture",G._colorsTexture,$t));let $n=W.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&P.update(G,W,nn),(Wi||Pt.receiveShadow!==G.receiveShadow)&&(Pt.receiveShadow=G.receiveShadow,ge.setValue(U,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Je.envMapIntensity.value=N.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Jy()),Wi){if(ge.setValue(U,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&Zm(Je,ps),mt&&k.fog===!0&&ht.refreshFogUniforms(Je,mt),ht.refreshMaterialUniforms(Je,k,yt,Ft,y.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Le=S,qe=0;for(let ri of y.state.lightProbeGridArray)ri.texture!==null&&(Le.textures[qe]=ri.texture,Le.min[qe]=ri.boundingBox.min,Le.max[qe]=ri.boundingBox.max,Le.resolution[qe]=ri.resolution,Le.intensity[qe]=ri.intensity,qe++);for(let ri in Le)Le[ri].length=qe;Je.probesSH.value=Le.textures,Je.probesMin.value=Le.min,Je.probesMax.value=Le.max,Je.probesResolution.value=Le.resolution,Je.probesIntensity.value=Le.intensity}wr.upload(U,dd(Pt),Je,$t)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(wr.upload(U,dd(Pt),Je,$t),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ge.setValue(U,"center",G.center),ge.setValue(U,"modelViewMatrix",G.modelViewMatrix),ge.setValue(U,"normalMatrix",G.normalMatrix),ge.setValue(U,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let Le=k.uniformsGroups;for(let qe=0,ri=Le.length;qe<ri;qe++){let md=Le[qe];Mt.update(md,nn),Mt.bind(md,nn)}}return nn}function Zm(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Jm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,N,W){let k=zt.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),zt.get(T.texture).__webglTexture=N,zt.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let W=zt.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,W=0){K=T,q=N,V=W;let k=null,G=!1,mt=!1;if(T){let gt=zt.get(T);if(gt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,gt.__webglFramebuffer),ft.copy(T.viewport),At.copy(T.scissor),Jt=T.scissorTest,ct.viewport(ft),ct.scissor(At),ct.setScissorTest(Jt),X=-1;return}else if(gt.__webglFramebuffer===void 0)$t.setupRenderTarget(T);else if(gt.__hasExternalTextures)$t.rebindTextures(T,zt.get(T.texture).__webglTexture,zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Wt=T.depthTexture;if(gt.__boundDepthTexture!==Wt){if(Wt!==null&&zt.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Ut=zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?k=Ut[N][W]:k=Ut[N],G=!0):T.samples>0&&$t.useMultisampledRTT(T)===!1?k=zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?k=Ut[W]:k=Ut,ft.copy(T.viewport),At.copy(T.scissor),Jt=T.scissorTest}else ft.copy(Bt).multiplyScalar(yt).round(),At.copy(ne).multiplyScalar(yt).round(),Jt=pe;if(W!==0&&(k=F),ct.bindFramebuffer(U.FRAMEBUFFER,k)&&ct.drawBuffers(T,k),ct.viewport(ft),ct.scissor(At),ct.setScissorTest(Jt),G){let gt=zt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,W)}else if(mt){let gt=N;for(let wt=0;wt<T.textures.length;wt++){let Ut=zt.get(T.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Ut.__webglTexture,W,gt)}}else if(T!==null&&W!==0){let gt=zt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,W)}X=-1};function pd(T){let N=zt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Ae.textureFormatReadable(T.format),N.__typeReadable=Ae.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,W,k,G,mt,It,gt=0){if(!(T&&T.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ut=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,wt);try{let Wt=T.textures[gt],ce=Wt.format,Lt=Wt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let re=pd(Wt);if(re.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-k&&W>=0&&W<=T.height-G&&U.readPixels(N,W,k,G,rt.convert(ce),rt.convert(Lt),mt)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,k,G,mt,It,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=T.width-k&&W>=0&&W<=T.height-G){let Ut=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,wt);let Wt=T.textures[gt],ce=Wt.format,Lt=Wt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let re=pd(Wt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(N,W,k,G,rt.convert(ce),rt.convert(Lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Nf(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Be),U.deleteSync(Re),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,W=0){let k=Math.pow(2,-W),G=Math.floor(T.image.width*k),mt=Math.floor(T.image.height*k),It=N!==null?N.x:0,gt=N!==null?N.y:0;$t.setTexture2D(T,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,It,gt,G,mt),ct.unbindTexture()},this.copyTextureToTexture=function(T,N,W=null,k=null,G=0,mt=0){let It,gt,wt,Ut,Wt,ce,Lt,re,Be,Re=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(W!==null)It=W.max.x-W.min.x,gt=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Wt=W.min.y,ce=W.isBox3?W.min.z:0;else{let ge=Math.pow(2,-G);It=Math.floor(T.width*ge),gt=Math.floor(T.height*ge),T.isDataArrayTexture?wt=Re.depth:T.isData3DTexture?wt=Math.floor(Re.depth*ge):wt=1,Ut=0,Wt=0,ce=0}k!==null?(Lt=k.x,re=k.y,Be=k.z):(Lt=0,re=0,Be=0);let Ee=rt.convert(N.format),en=rt.convert(N.type),Pt;N.isData3DTexture?($t.setTexture3D(N,0),Pt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($t.setTexture2DArray(N,0),Pt=U.TEXTURE_2D_ARRAY):($t.setTexture2D(N,0),Pt=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=ct.getParameter(U.UNPACK_ROW_LENGTH),ye=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),fs=ct.getParameter(U.UNPACK_SKIP_PIXELS),nn=ct.getParameter(U.UNPACK_SKIP_ROWS),Ka=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,ce);let Wi=T.isDataArrayTexture||T.isData3DTexture,ps=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ge=zt.get(T),Je=zt.get(N),$n=zt.get(ge.__renderTarget),Le=zt.get(Je.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,$n.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let qe=0;qe<wt;qe++)Wi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(T).__webglTexture,G,ce+qe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(N).__webglTexture,mt,Be+qe)),U.blitFramebuffer(Ut,Wt,Ut+It,Wt+gt,Lt,re,Lt+It,re+gt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||zt.has(T)){let ge=zt.get(T),Je=zt.get(N);ct.bindFramebuffer(U.READ_FRAMEBUFFER,B),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let $n=0;$n<wt;$n++)Wi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ge.__webglTexture,G,ce+$n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,G),ps?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.__webglTexture,mt,Be+$n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Je.__webglTexture,mt),G!==0?U.blitFramebuffer(Ut,Wt,Ut+It,Wt+gt,Lt,re,Lt+It,re+gt,U.COLOR_BUFFER_BIT,U.NEAREST):ps?U.copyTexSubImage3D(Pt,mt,Lt,re,Be+$n,Ut,Wt,It,gt):U.copyTexSubImage2D(Pt,mt,Lt,re,Ut,Wt,It,gt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ps?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Pt,mt,Lt,re,Be,It,gt,wt,Ee,en,Re.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,mt,Lt,re,Be,Re.width,Re.height,wt,Ee,Re.data):U.texSubImage3D(Pt,mt,Lt,re,Be,It,gt,wt,Ee,en,Re):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,Lt,re,It,gt,Ee,en,Re.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,Lt,re,Re.width,Re.height,Ee,Re.data):U.texSubImage2D(U.TEXTURE_2D,mt,Lt,re,It,gt,Ee,en,Re);ct.pixelStorei(U.UNPACK_ROW_LENGTH,fn),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,fs),ct.pixelStorei(U.UNPACK_SKIP_ROWS,nn),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Ka),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Pt),ct.unbindTexture()},this.initRenderTarget=function(T){zt.get(T).__webglFramebuffer===void 0&&$t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$t.setTextureCube(T,0):T.isData3DTexture?$t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$t.setTexture2DArray(T,0):$t.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){q=0,V=0,K=null,ct.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Fa=new qt,Sp=new me,bp=new tn,cc=new In,wp=new L,vu=new L,we=class{constructor(){this.g=[]}add(t,e,n=[0,0,0],s=[0,0,0],r=1){return cc.set(s[0],s[1],s[2]),bp.setFromEuler(cc),wp.set(...n),Array.isArray(r)?vu.set(...r):vu.set(r,r,r),Sp.compose(wp,bp,vu),this.addM(t,e,Sp)}addM(t,e,n){return this.g.push([t,e,n.clone()]),this}kit(t,e=[0,0,0],n=[0,0,0],s=1){cc.set(n[0],n[1],n[2]);let r=new tn().setFromEuler(cc),a=new me().compose(new L(...e),r,Array.isArray(s)?new L(...s):new L(s,s,s));for(let[o,l,c]of t.g)this.g.push([o,l,new me().multiplyMatrices(a,c)]);return this}build(){let t=0,e=0;for(let[u]of this.g)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Uint32Array(e),o=0,l=0,c=new L,h=new Xt;for(let[u,d,g]of this.g){let _=u.attributes.position,p=u.attributes.normal;h.getNormalMatrix(g);let m=typeof d=="function";m||Fa.set(d);let v=g.determinant()<0;for(let S=0;S<_.count;S++){let A=(o+S)*3;c.fromBufferAttribute(_,S).applyMatrix4(g),n[A]=c.x,n[A+1]=c.y,n[A+2]=c.z,m&&Fa.set(d(c.x,c.y,c.z)),c.fromBufferAttribute(p,S).applyMatrix3(h).normalize(),s[A]=c.x,s[A+1]=c.y,s[A+2]=c.z,r[A]=Fa.r,r[A+1]=Fa.g,r[A+2]=Fa.b}let M=u.index?u.index.count:_.count;for(let S=0;S<M;S++){let A=v?S-S%3+[0,2,1][S%3]:S;a[l+S]=o+(u.index?u.index.getX(A):A)}o+=_.count,l+=M}let f=new Ne;return f.setAttribute("position",new Ke(n,3)),f.setAttribute("normal",new Ke(s,3)),f.setAttribute("color",new Ke(r,3)),f.setIndex(new Ke(a,1)),f}},E={s:new As(1,20,14),sl:new As(1,10,8),ico:new ga(1,1),half:new As(1,20,10,0,Math.PI*2,0,Math.PI/2),b:new Qi(1,1,1),c:new Pn(1,1,1,20),c6:new Pn(1,1,1,6),k:new di(1,1,16),k4:new di(1,1,4),tap:new Pn(.7,1,1,20),t:new Qn(1,.16,10,32),tt:new Qn(1,.07,8,40),sq:new Qn(1.15,.15,8,4).rotateZ(Math.PI/4),arcT:new Qn(1,.08,8,24,Math.PI),arc:new Qn(1,.2,8,18,Math.PI),oct:new _a(1,0),d:new jn(1,24)},Tp=(i,t=.3,e=.08)=>{let n=new bs(i.map(r=>new at(...r))),s=new _r(n,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2,steps:1});return s.translate(0,0,-t/2),s},jy=(i=5,t=.45)=>{let e=[];for(let n=0;n<i*2;n++){let s=n*Math.PI/i,r=n%2?t:1;e.push([Math.sin(s)*r,Math.cos(s)*r])}return e};E.star=Tp(jy());var Qy=()=>{let i=[];for(let t=0;t<32;t++){let e=t/32*Math.PI*2;i.push([Math.pow(Math.sin(e),3),(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e))/16])}return i.reverse()};E.heart=Tp(Qy());function _e(i,t,e,n=.08){let s=new bs,r=i/2-n,a=t/2-n;s.absarc(r,a,n,0,Math.PI/2),s.absarc(-r,a,n,Math.PI/2,Math.PI),s.absarc(-r,-a,n,Math.PI,Math.PI*1.5),s.absarc(r,-a,n,Math.PI*1.5,Math.PI*2);let o=Math.min(n,e/2-.001)*.8,l=new _r(s,{depth:e-2*o,bevelEnabled:!0,bevelSize:.001,bevelThickness:o,bevelSegments:3,curveSegments:5});return l.translate(0,0,-(e-2*o)/2),l}var xi=new Ki({vertexColors:!0,roughness:.62,metalness:0}),yu=new Sn({vertexColors:!0});function Ui(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var je=["#ff6b6b","#ff9a3d","#ffcf4a","#a5d94f","#3fb872","#2fc4b2","#4aa8ff","#4b6bff","#8a63f2","#c77dff","#ff7ac2","#b07a4f","#f4efe6","#8d97a8","#33384d"],ke="#ffffff",cn="#232338",Qe=(i,t,e)=>"#"+new qt(i).lerp(new qt(t),e).getHexString(),Er={b:{n:6},p:{n:7,c:"pc"},e:{n:6},m:{n:6},t:{n:9,c:"tc"},w:{n:8,c:"wc"},h:{n:9,c:"hc"},g:{n:5,c:"gc"},n:{n:5,c:"nc"},k:{n:6,c:"kc"},d:{n:8,c:"dc"},r:{n:13,c:"rc"}},Su=["b","c","p","pc","e","m","t","tc","w","wc","h","hc","g","gc","n","nc","k","kc","d","dc","r","rc"],Rp=i=>Er[i]?Er[i].n:je.length,hc=i=>Su.map(t=>i[t]|0).join("."),Cr=i=>{let t=String(i||"").split("."),e={};return Su.forEach((n,s)=>{let r=parseInt(t[s])||0;e[n]=Math.min(Math.max(r,0),Rp(n)-1)}),e};function uc(i=Math.random){let t=n=>Math.floor(i()*n),e={};Su.forEach(n=>e[n]=t(Rp(n)));for(let n of["g","n","k","d","p"])i()<.68&&(e[n]=0);return i()<.55&&(e.h=0),e.h&&(e.t=0),e.w===7&&(e.w=0),[5,6,7].includes(e.t)&&(e.t=0),(i()<.35||e.h)&&(e.r=0),e}var Ky=[{H:1.2,lo:.56,hi:.36,p:2.4,q:2,sq:2},{H:1.08,lo:.56,hi:.56,p:2,q:2,sq:2},{H:1.12,lo:.5,hi:.5,p:7,q:3,sq:5},{H:1.25,lo:.34,hi:.58,p:2.3,q:2,sq:2},{H:1.5,lo:.5,hi:.27,p:3,q:2,sq:2},{H:1,lo:.64,hi:.5,p:3,q:2.4,sq:2.6}],Nn=.13;function vi(i,t){let e=Math.abs(2*t-1);return(i.lo+(i.hi-i.lo)*t)*Math.pow(Math.max(0,1-Math.pow(e,i.p)),1/i.q)}function ni(i,t,e,n=0){let s=vi(i,t)+n,r=Math.sin(e),a=Math.cos(e),o=Math.pow(Math.pow(Math.abs(a),i.sq)+Math.pow(Math.abs(r),i.sq),-1/i.sq);return new L(s*o*r,Nn+i.H*t,s*o*a)}function Cp(i,t,e,n){let r=ni(t,e,n+.01).sub(ni(t,e,n-.01)),a=ni(t,Math.min(e+.01,.995),n).sub(ni(t,Math.max(e-.01,.005),n)),o=new L().crossVectors(r,a).normalize(),l=ni(t,e,n);return o.x*l.x+o.z*l.z+o.y*(e-.5)*.2<0&&o.negate(),o}function ze(i,t,e,n,s={}){let r=s.rows||10,a=s.seg||28,o=s.a0??0,l=s.a1??Math.PI*2,c=l-o>6.28,h=[],f=[];for(let g=0;g<=r;g++){let _=t+(e-t)*g/r,p=(s.flare||0)*Math.pow(1-g/r,1.5);for(let m=0;m<(c?a:a+1);m++){let v=o+(l-o)*m/a,M=ni(i,Math.min(Math.max(_,.001),.999),v,n+p+(s.wave?Math.sin(v*s.wave)*p*.25:0));h.push(M.x,M.y-(s.drop||0)*(1-g/r),M.z)}}let u=c?a:a+1;for(let g=0;g<r;g++)for(let _=0;_<a;_++){let p=g*u+_,m=g*u+(_+1)%u,v=p+u,M=m+u;f.push(p,m,v,m,M,v)}if(s.cap){let g=u*(r+1);h.push(0,h[1],0,0,h[h.length-2],0);for(let _=0;_<a;_++){let p=(_+1)%u;f.push(g,p,_,g+1,r*u+_,r*u+p)}}let d=new Ne;if(d.setAttribute("position",new oe(h,3)),d.setIndex(f),d.computeVertexNormals(),s.two){let g=f.length;for(let _=0;_<g;_+=3)f.push(f[_],f[_+2],f[_+1]);d.setIndex(f)}return d}var Ap=new L(0,0,1);function Yt(i,t,e,n,s,r,a,o=0,l=0){let c=Cp(null,t,s,r),h=ni(t,s,r).addScaledVector(c,o),f=new tn().setFromUnitVectors(Ap,c);l&&f.multiply(new tn().setFromAxisAngle(Ap,l)),i.addM(e,n,new me().compose(h,f,Array.isArray(a)?new L(...a):new L(a,a,a)))}function tM(i,t,e){let s=t.hi<.3?.5:.38,r=t.hi<.3?.105:.13,a=(o,l,c)=>{Yt(i,t,E.s,ke,l,o,[c,c*1.12,c*.55],0),Yt(i,t,E.s,cn,l-.004,o*.94,[c*.58,c*.66,c*.3],c*.38),Yt(i,t,E.sl,ke,l+c*.28,o*.94+.05,c*.2,c*.66)};if(e===0)a(s,.67,r),a(-s,.67,r);else if(e===1)for(let o of[s,-s])Yt(i,t,E.s,cn,.67,o,[r*.62,r*.85,r*.35],0),Yt(i,t,E.sl,ke,.67+.035,o+.05,r*.24,r*.3);else if(e===2)for(let o of[s,-s])Yt(i,t,E.arc,cn,.67,o,[r*.75,r*.8,r*.6],.01);else if(e===3)a(s*1.35,.67,r*.85),a(-s*1.35,.67,r*.85),a(0,.67+.07,r*.9);else if(e===4)for(let o of[s,-s])Yt(i,t,E.s,ke,.67,o,[r*1.1,r*1.2,r*.5],0),Yt(i,t,E.star,"#6a4bff",.67,o,r*.72,r*.5);else for(let o of[s,-s])a(o,.67,r),Yt(i,t,E.b,cn,.67+.13,o,[r*1.5,r*.3,r*.3],.02,o>0?-.25:.25)}function eM(i,t,e){e===0?Yt(i,t,E.arc,cn,.5+.02,0,[.12,.09,.09],.005,Math.PI):e===1?(Yt(i,t,E.s,"#7a1f3a",.5,0,[.13,.1,.04],0),Yt(i,t,E.s,"#ff8fa3",.5-.035,0,[.08,.045,.05],.005)):e===2?(Yt(i,t,E.arc,cn,.5+.02,0,[.13,.08,.09],.005,Math.PI),Yt(i,t,E.b,ke,.5-.05,.03,[.07,.08,.04],.02)):e===3?(Yt(i,t,E.arc,cn,.5+.01,.16,[.075,.06,.07],.005,Math.PI),Yt(i,t,E.arc,cn,.5+.01,-.16,[.075,.06,.07],.005,Math.PI),Yt(i,t,E.s,"#ff7a9a",.5+.045,0,[.045,.035,.03],.01)):e===4?Yt(i,t,E.t,cn,.5,0,[.055,.065,.1],0):(Yt(i,t,E.arc,cn,.5+.03,0,[.13,.08,.09],.005,Math.PI),Yt(i,t,E.s,"#ff6f91",.5-.06,.09,[.05,.075,.03],.01));for(let s of[.62,-.62])Yt(i,t,E.s,"#ff9bb0",.5+.05,t.hi<.3?s*1.2:s,[.07,.045,.015],0)}function nM(i,t,e,n,s){let r=Nn+t.H,a=t.hi,o=Qe(n,"#000000",.15);if(e===1)for(let l of[1,-1])i.add(E.s,s,[l*a*.42,r+.22,0],[0,0,-l*.18],[.1,.34,.07]),i.add(E.s,n,[l*a*.42,r+.22,.045],[0,0,-l*.18],[.055,.24,.04]);if(e===2)for(let l of[1,-1])i.add(E.k,s,[l*a*.62,r-.02,0],[0,0,-l*.35],[.16,.3,.1]),i.add(E.k,n,[l*a*.62,r-.03,.05],[0,0,-l*.35],[.09,.2,.07]);if(e===3)for(let l of[1,-1])i.add(E.c,cn,[l*.16,r+.12,0],[0,0,-l*.4],[.02,.34,.02]),i.add(E.s,n,[l*.24,r+.32,0],[0,0,0],.085);if(e===4)for(let l of[1,-1])i.add(E.k,n,[l*a*.6,r+.03,0],[0,0,-l*.5],[.1,.3,.1]);if(e===5)for(let l=0;l<5;l++)i.add(E.s,l%2?o:n,[(l-2)*.11,r+.04-Math.abs(l-2)*.035,.05],[0,0,(2-l)*.3],[.1,.14,.13]);if(e===6)for(let l=0;l<6;l++)i.add(E.k,l%2?o:n,[0,r+.1-Math.pow(l-1.5,2)*.018,.2-l*.11],[-.15*l+.2,0,0],[.06,.34,.1]);if(e===7){for(let l of[1,-1])i.add(E.s,n,[l*(a+.2),r-.28,-.02],[0,0,l*.3],[.13,.24,.13]),i.add(E.s,o,[l*(a*.95),r-.16,0],[0,0,0],.07);i.add(E.half,n,[0,r-.26,-.03],[0,0,0],[a*.98,.33,a*.98])}if(e===8){i.add(E.c,"#3b8f4c",[0,r+.09,0],[0,0,.1],[.022,.22,.022]);for(let l of[1,-1])i.add(E.s,Qe(n,"#4fc06a",.35),[l*.12,r+.22,0],[0,0,l*.5],[.15,.06,.09])}}function iM(i,t,e,n,s){if(!e)return;let r=Qe(n,"#000000",.16),a=Qe(n,"#ffffff",.28),o=Math.max(vi(t,.84),.26),l=Nn+t.H,c="#ffffff",h=(_,p,m,v=n,M=0)=>{s&&_>.84||Yt(i,t,E.s,v,_,p,m,M)},f=(_,p,m,v,M=n,S)=>i.add(E.s,M,[_,p,m],S||[0,0,0],v),u=(_=.84)=>{s||i.add(ze(t,_,.999,.05,{rows:6,cap:1}),n)},d=(_=5,p=.62,m=.12)=>{if(!s)for(let v=0;v<_;v++){let M=(v/(_-1)-.5)*2*p;h(.84,M,[m*.95,m*.85,m*.55],v%2?a:n,.02)}},g=(_,p=1.15,m=.055)=>{i.add(ze(t,_,s?.94:.9,m,{a0:p,a1:Math.PI*2-p,two:1,rows:8,seg:24}),n);let v=9;for(let M=0;M<v;M++){let S=p+(Math.PI*2-2*p)*M/(v-1);Yt(i,t,E.s,M%2?r:n,_+.01,S,[.125,.1,.085],.02)}};if(e===1){u(),d(6,.75,.12);for(let _ of[1,-1])h(.76,_*1.2,[.09,.13,.06])}if(e===2&&(u(),d(6,.7,.125),g(.5)),e===3){if(u(),!s)for(let _ of[1,-1])h(.86,_*.38,[.2,.1,.07],n,.01),h(.8,_*.78,[.1,.15,.07]);g(.14,1.25,.07)}if(e===4){u(.82),d(4,.5,.1);let _=l-.02,p=-o*.75;if(!s)i.add(E.t,c,[0,_,p],[.9,0,0],[.1,.1,.28]),f(0,_+.1,p-.12,[.15,.15,.15]),f(0,_-.04,p-.27,[.15,.2,.14],a,[.35,0,0]),f(0,_-.3,p-.3,[.13,.22,.12]),f(0,_-.52,p-.25,[.08,.14,.08],r);else{let m=-vi(t,.7);f(0,Nn+t.H*.66,m-.1,[.13,.16,.12]),f(0,Nn+t.H*.48,m-.14,[.11,.19,.1],a)}}if(e===5){u(.82),d(5,.6,.11);for(let _ of[1,-1]){let p=_*(vi(t,.78)+.05),m=Nn+t.H*.78;i.add(E.s,c,[p,m,0],[0,0,0],.07),f(p+_*.14,m+.02,0,[.15,.16,.15]),f(p+_*.2,m-.17,0,[.12,.18,.12],a,[0,0,_*.2])}}if(e===6){if(u(.82),!s)for(let _ of[1,-1])h(.86,_*.4,[.21,.1,.07],n,.01);for(let _ of[1,-1]){for(let m=0;m<5;m++){let v=.7-m*.11,M=ni(t,Math.max(v,.08),_*1.02,.085);i.add(E.s,m%2?a:n,[M.x,M.y,M.z],[0,0,_*(m%2?.5:-.5)],[.1,.085,.085])}let p=ni(t,.16,_*1.02,.09);i.add(E.s,c,[p.x,p.y,p.z],[0,0,0],.05),f(p.x,p.y-.08,p.z,[.06,.08,.05],r)}}if(e===7)if(u(.82),d(5,.6,.1),s){let _=-vi(t,.68);f(0,Nn+t.H*.68,_-.12,.16)}else i.add(E.t,c,[0,l+.03,-.03],[Math.PI/2,0,0],[.13,.13,.3]),f(0,l+.16,-.03,[.2,.18,.2]),f(.05,l+.24,.03,[.11,.07,.11],a);if(e===8){let _=t.sq>3,p=_?1.5:1.22,m=[0,Nn+t.H*(_?.9:.86),_?-.04:-.1];s||f(m[0],m[1]+.1,m[2],[o*p,o*1.02,o*p*.88]);for(let v=0;v<22;v++){let M=v*2.4,S=v/22;if(s&&S>.45)continue;let A=-.35+S*1.35,y=Math.sqrt(Math.max(0,1-Math.pow(S*.95,2))),x=Math.sin(M)*y*o*p,b=Math.cos(M)*y*o*p*.88+m[2];b>.06&&A<(_?.2:.42)||f(x,m[1]+A*o*.95,b,.15,v%3?n:a)}}if(e===9){u();for(let _=0;_<26;_++){let p=.5+_%5*.105,m=.95+_*.618%1*(Math.PI*2-1.9);h(p,m,[.105,.105,.095],[n,a,r][_%3],.05)}if(!s)for(let _=0;_<8;_++)h(.85+_%2*.06,(_/7-.5)*1.7,[.1,.1,.085],_%2?a:n,.03)}if(e===10&&(u(.84),!s))for(let _=0;_<15;_++){let p=_<9,m=p?_/9*6.283:_/6*6.283+.3,v=p?.88:.965,M=Cp(null,t,v,m),S=ni(t,v,m,.02);M.y+=.55,M.normalize(),i.addM(E.k,_%2?a:n,new me().compose(S.addScaledVector(M,.12),new tn().setFromUnitVectors(new L(0,1,0),M),new L(.1,.34,.1)))}if(e===11&&!s)for(let _=0;_<7;_++){let p=_/6,m=o*(.75-p*1.6),v=l-.06-Math.pow(p-.42,2)*.5;i.add(E.k,_%2?a:n,[0,v+.14,m],[.5-p*1.3,0,0],[.075,.42,.12])}if(e===12&&(u(),d(5,.62,.115),g(.36,1.2,.06),!s)){for(let p of[1,-1])Yt(i,t,E.s,"#ff5d9e",.86,.85,[.12,.08,.05],.11,p*.5+(p<0?Math.PI:0));let _=ni(t,.86,.85,.14);for(let p of[1,-1])i.add(E.s,"#ff5d9e",[_.x+p*.09,_.y+.02,_.z],[0,.8,p*.5],[.1,.065,.05]);i.add(E.s,"#ffd34d",[_.x,_.y+.02,_.z+.03],[0,0,0],.045)}}function sM(i,t,e,n){let s=Qe(n,"#000000",.18),r=Qe(n,"#ffffff",.55);if(e===1&&i.add(ze(t,.1,.42,.028),n).add(ze(t,.1,.13,.036,{rows:2}),s),e===2)for(let a=0;a<5;a++)i.add(ze(t,.1+a*.064,.1+(a+1)*.064,.028,{rows:2}),a%2?ke:n);if(e===3&&i.add(ze(t,.1,.42,.03,{flare:.26,two:1,wave:6,seg:48}),n),e===4&&(i.add(ze(t,.1,.42,.028),n),Yt(i,t,E.star,"#ffd34d",.3,0,.11,.05)),e===5&&(i.add(ze(t,.2,.3,.03,{flare:.34,two:1,wave:8,seg:56}),r),i.add(ze(t,.22,.3,.04,{flare:.24,two:1,wave:7,seg:56}),n),i.add(ze(t,.29,.33,.03,{rows:2}),s)),e===6&&(i.add(ze(t,.03,.24,.028),n),i.add(ze(t,.22,.26,.036,{rows:2}),s)),e===7){i.add(ze(t,.1,.44,.03),n),i.add(ze(t,.1,.44,.034,{a0:-.07,a1:.07,seg:3}),ke);for(let a of[.18,.27,.36])Yt(i,t,E.s,s,a,0,.028,.045);i.add(ze(t,.4,.46,.06,{rows:3}),r)}}function rM(i,t,e,n){let s=Nn+t.H*.86,r=Math.max(vi(t,.86)*1.06,.27),a=Qe(n,"#000000",.2),o=Qe(n,"#ffffff",.5);if(e===1&&(i.add(E.half,n,[0,s,0],[0,0,0],[r,r*.85,r]),i.add(E.s,a,[0,s+.02,r*.95],[.12,0,0],[r*.75,.03,r*.6]),i.add(E.s,a,[0,s+r*.85,0],[0,0,0],.045)),e===2){for(let l=0;l<7;l++){let c=l/7*Math.PI*2;i.add(E.k4,"#ffc933",[Math.sin(c)*r*.72,s+.26,Math.cos(c)*r*.72],[0,c,0],[.09,.22,.05]),i.add(E.sl,n,[Math.sin(c)*r*.77,s+.38,Math.cos(c)*r*.77],[0,0,0],.045)}i.add(new Pn(r*.78,r*.78,.16,24,1,!1),"#ffc933",[0,s+.14,0])}if(e===3&&(i.add(E.half,n,[0,s,0],[0,0,0],[r*1.05,r*.95,r*1.05]),i.add(E.t,o,[0,s+.02,0],[Math.PI/2,0,0],[r*1,r*1,.5]),i.add(E.s,ke,[0,s+r*.98,0],[0,0,0],.12)),e===4){i.add(E.k,n,[0,s+.36,0],[0,0,0],[r*.68,.6,r*.68]),i.add(E.s,ke,[0,s+.68,0],[0,0,0],.08);for(let l=0;l<6;l++){let c=l*2.1;i.add(E.sl,o,[Math.sin(c)*r*(.55-l*.07),s+.16+l*.07,Math.cos(c)*r*(.55-l*.07)],[0,0,0],.045)}}if(e===5)for(let l=0;l<9;l++){let c=l/9*Math.PI*2,h=Math.sin(c)*r*.95,f=Math.cos(c)*r*.95;i.add(E.s,l%3?n:ke,[h,s+.1,f],[0,0,0],.09),i.add(E.sl,"#ffd34d",[h*1.16,s+.11,f*1.16],[0,0,0],.045)}if(e===6){i.add(E.arcT,a,[0,s-.1,0],[0,0,0],[r*1.1,r*1.28,r*.3]);for(let l of[1,-1])i.add(E.c,n,[l*r*1.14,s-.14,0],[0,0,Math.PI/2],[.15,.13,.15]),i.add(E.c,o,[l*r*1.14+l*.07,s-.14,0],[0,0,Math.PI/2],[.09,.03,.09])}if(e===7&&(i.add(E.c,a,[0,s+.06,0],[0,0,0],[r*1.5,.045,r*1.5]),i.add(E.tap,n,[0,s+.28,0],[0,0,0],[r*.85,.42,r*.85]),i.add(E.c,o,[0,s+.13,0],[0,0,0],[r*.85,.08,r*.85])),e===8)for(let l of[1,-1])i.add(E.s,n,[r*.5+l*.13,s+.16,r*.45],[0,0,l*.45],[.14,.1,.06]),i.add(E.s,a,[r*.5,s+.16,r*.48],[0,0,0],.05)}function aM(i,t,e,n){let r=t.hi<.3?.5:.38,a=t.hi<.3?.13:.16;if(!(e<1)){for(let o of[r,-r])e===1&&Yt(i,t,E.sq,n,.67,o,[a*1.12,a*.95,a],.09),e===2&&(Yt(i,t,E.s,cn,.67,o,[a*1.05,a*.85,.05],.08),Yt(i,t,E.t,n,.67,o,[a,a*.82,a*.9],.09)),e===3&&(Yt(i,t,E.star,n,.67,o,[a*1.25,a*1.25,a*.5],.1),Yt(i,t,E.s,cn,.67,o,[a*.5,a*.5,.05],.13)),e===4&&(Yt(i,t,E.heart,n,.67,o,[a*1.1,a*1.1,a*.5],.1),Yt(i,t,E.s,cn,.67,o,[a*.5,a*.45,.05],.13));Yt(i,t,E.b,n,.67+.01,0,[.12,.03,.03],.12)}}function oM(i,t,e,n){let s=Qe(n,"#000000",.2);if(e===1&&(i.add(ze(t,.4,.47,.05,{rows:4}),n),Yt(i,t,_e(.15,.34,.06,.04),n,.33,.35,1,.07),Yt(i,t,_e(.15,.06,.065,.02),ke,.26,.35,1,.075)),e===2){for(let r of[1,-1])Yt(i,t,E.k,n,.43,r*.17,[.09,.16,.05],.06,r*Math.PI/2);Yt(i,t,E.s,s,.43,0,.045,.07)}if(e===3)for(let r=-5;r<=5;r++)Yt(i,t,E.sl,r%2?n:ke,.44-.05*Math.cos(r*.3),r*.24,.05,.045);e===4&&(Yt(i,t,E.c,"#ffc933",.36,0,[.11,.04,.11],.05),i.add(ze(t,.43,.45,.03,{rows:2,a0:-1.5,a1:1.5}),n),Yt(i,t,E.star,ke,.36,0,.07,.07))}function lM(i,t,e,n){let s=Qe(n,"#000000",.2),r=Qe(n,"#ffffff",.5),a=-vi(t,.4),o=Nn+t.H*.4;if(e===1&&(i.add(_e(.5,.54,.26,.1),n,[0,o,a-.1]),i.add(_e(.34,.22,.1,.05),s,[0,o-.1,a-.26]),i.add(E.s,r,[0,o-.02,a-.32],[0,0,0],.035)),e===2&&i.add(ze(t,.02,.46,.07,{a0:Math.PI*.55,a1:Math.PI*1.45,flare:.3,two:1,seg:16}),(l,c)=>c<o-.28?r:n),e===3)for(let l of[1,-1])i.add(E.s,n,[l*.38,o+.2,a-.1],[0,l*.5,l*-.6],[.16,.4,.05]),i.add(E.s,r,[l*.32,o-.14,a-.1],[0,l*.5,l*-1.1],[.12,.27,.045]);if(e===4)for(let l of[1,-1])i.add(E.c,n,[l*.15,o,a-.14],[0,0,0],[.12,.44,.12]),i.add(E.k,s,[l*.15,o+.3,a-.14],[0,0,0],[.12,.18,.12]),i.add(E.k,"#ff9a3d",[l*.15,o-.32,a-.14],[Math.PI,0,0],[.09,.22,.09]);if(e===5){i.add(E.s,n,[0,o,a-.04],[0,0,0],[.44,.46,.22]);for(let l=0;l<6;l++){let c=l/6*6.28;i.add(E.s,s,[Math.sin(c)*.25,o+Math.cos(c)*.26,a-.16],[0,0,0],[.1,.1,.08])}i.add(E.s,s,[0,o,a-.21],[0,0,0],[.12,.12,.08])}}function cM(i,t,e){let n=Qe(e,"#ffffff",.5);if(t===1&&(i.add(E.c,"#9aa3b5",[0,.42,.05],[0,0,0],[.01,.8,.01]),i.add(E.s,e,[0,1.02,.05],[0,0,0],[.25,.3,.25]),i.add(E.sl,ke,[.1,1.14,.2],[0,0,0],.05)),t===2&&(i.add(E.c,"#fff2c9",[0,.16,.08],[.3,0,0],[.022,.46,.022]),i.add(E.star,e,[0,.44,.17],[.3,0,0],.15)),t===3&&(i.add(E.c,"#8a5a3a",[0,.3,.05],[0,0,0],[.02,.8,.02]),i.add(_e(.36,.24,.03,.03),e,[.2,.56,.05]),i.add(E.heart,ke,[.2,.56,.07],[0,0,0],.07)),t===4&&(i.add(E.k,"#e0a566",[0,.06,.08],[Math.PI,0,0],[.09,.26,.09]),i.add(E.s,e,[0,.22,.08],[0,0,0],.11),i.add(E.s,n,[0,.34,.08],[0,0,0],.085),i.add(E.sl,"#ff4d5e",[0,.43,.08],[0,0,0],.04)),t===5&&(i.add(E.s,e,[0,.03,.16],[0,0,0],.17),i.add(E.t,ke,[0,.03,.16],[.6,0,0],[.165,.165,.12])),t===6){i.add(E.c,"#3b8f4c",[0,.14,.06],[0,0,0],[.018,.4,.018]);for(let s=0;s<6;s++){let r=s/6*6.28;i.add(E.s,e,[Math.sin(r)*.1,.38+Math.cos(r)*.1,.08],[0,0,0],[.065,.065,.04])}i.add(E.s,"#ffd34d",[0,.38,.1],[0,0,0],.06)}t===7&&(i.add(_e(.3,.36,.08,.03),e,[0,.08,.14]),i.add(_e(.27,.33,.085,.01),ke,[.015,.08,.14]),i.add(_e(.3,.36,.03,.03),e,[0,.08,.19]),i.add(E.star,"#ffd34d",[0,.1,.21],[0,0,0],.08))}var Ep=E.s,Ip=(i,t)=>{E.s=i?E.sl:Ep;try{return t()}finally{E.s=Ep}},hM=(i,t)=>Ip(t,()=>uM(i,t));function uM(i,t){let e=Ky[i.b],n=je[i.c],s=je[i.pc],r=Qe(n,"#ffffff",.55),a=Qe(n,"#000000",.14),o=new we;if(o.add(ze(e,.001,.999,0,t?{rows:14,seg:24,cap:1}:{rows:22,seg:36,cap:1}),n),[1,2,3,4,7].includes(i.w)||Yt(o,e,E.s,r,.3,0,[vi(e,.3)*.62,e.H*.24,.05],-.02),i.p===1)for(let[_,p,m]of[[.25,1.3,.11],[.45,2,.13],[.7,1.5,.09],[.3,2.9,.12],[.62,2.9,.14],[.35,-1.4,.12],[.58,-1.9,.1],[.78,-1.3,.07],[.85,2.6,.08],[.22,-2.3,.1]])Yt(o,e,E.s,s,_,p,[m,m,.02],0);if(i.p===2)for(let _ of[.14,.3,.46,.78,.9])o.add(ze(e,_,_+.065,.008,{rows:2,a0:_>.1&&_<.5?.62:.01,a1:_>.1&&_<.5?5.66:6.27,seg:30}),s);if(i.p===3&&Yt(o,e,E.heart,s,.3,0,.15,.02),i.p===4&&Yt(o,e,E.star,s,.3,0,.17,.02),i.p===5&&["#ff6b6b","#ffb13d","#ffe14a","#4fc06a","#4aa8ff","#a06bff"].forEach((_,p)=>o.add(ze(e,.14+p*.05,.19+p*.05,.009,{rows:2}),_)),i.p===6)for(let _=0;_<16;_++)Yt(o,e,E.star,s,.2+_*37%70/100,.9+_*53%100/100*4.5,.05,.005,_);iM(o,e,i.r,je[i.rc],!!i.h&&![5,6,8].includes(i.h)),nM(o,e,i.h&&i.h!==8&&[5,6].includes(i.t)?0:i.t,je[i.tc],n),sM(o,e,i.w,je[i.wc]),rM(o,e,i.h,je[i.hc]),aM(o,e,i.g,je[i.gc]),oM(o,e,i.n,je[i.nc]),lM(o,e,i.k,je[i.kc]),eM(o,e,i.m);let l=new we;tM(l,e,i.e);let c=[1,2,3,4,7].includes(i.w)?je[i.wc]:null,h=vi(e,.42),f=(_,p)=>{let m=new we;if(m.add(E.s,n,[_*.06,-.14,0],[0,0,_*.35],[.075,.21,.085]),m.add(E.s,n,[_*.13,-.31,0],[0,0,0],.085),c&&m.add(E.s,c,[_*.03,-.06,0],[0,0,_*.35],[.1,.14,.11]),p){let v=new we;cM(v,p,je[i.dc]),m.kit(v,[_*.16,-.3,.06])}return m.build()},u=i.w===6?je[i.wc]:a,d=()=>new we().add(E.s,u,[0,0,.05],[0,0,0],[.15,.1,.2]).build(),g=Math.max(vi(e,.14)*.55,.15);return{body:o.build(),eyes:l.build(),eyeY:Nn+e.H*.67,armL:f(-1,0),armR:f(1,i.d),foot:d(),ax:h*.94,ay:Nn+e.H*.43,fx:g,H:Nn+e.H+(i.h||i.t?.35:.05)}}var dc=["","כלב","חתול","ארנב","אוגר","תוכי","צב","דרקון קטן","חד־קרן"],za=["","🐶","🐱","🐰","🐹","🦜","🐢","🐲","🦄"],Oa=["#c98b55","#8a5a3a","#f6f1e7","#3a3a46","#a9b0bd","#ffb35c","#8ed16f","#6fb8ff","#ff9ccb","#a98bff"],Pp=9,Lp=(i,t,e)=>(i|0)+10*(t|0)+100*(e|0),dM=i=>(i=Math.max(0,i|0),{c:i%10,h:Math.floor(i/10)%10,hc:Math.min(Math.floor(i/100),je.length-1)}),fM={1:[.58,.28,.205],2:[.56,.26,.19],3:[.5,.17,.175],4:[.33,.02,.235],5:[.64,.06,.15],6:[.3,.38,.13],7:[.64,.2,.18],8:[.84,.3,.15]};function pM(i,t,e,n){if(!e)return;let[s,r,a]=fM[t],o=Qe(n,"#ffffff",.3),l=Qe(n,"#000000",.16),c=new we,h=(d,g,_,p)=>c.add(E.s,g,d,p||[0,0,0],_),f=t===8?-.25:0,u=()=>{for(let d=0;d<5;d++)h([(d-2)*.3,.86-Math.abs(d-2)*.1,.5+f],d%2?o:n,[.24,.3,.2],[.5,0,(2-d)*.22])};if(e===1&&u(),e===2){c.add(E.t,"#ffffff",[0,1.02,.1],[Math.PI/2,0,0],[.24,.24,.5]);for(let d=0;d<5;d++){let g=(d-2)*.42;h([Math.sin(g)*.5,1.42+Math.cos(g)*.14,.1],d%2?o:n,[.15,.5,.15],[0,0,-g])}}if(e===3)for(let d of[1,-1])h([d*.66,.86,.05],"#ffffff",.14),h([d*.92,1.02,.05],n,[.3,.34,.3]),h([d*1.18,.8,.05],o,[.2,.34,.2],[0,0,d*.5]);if(e===4)for(let d=0;d<6;d++){let g=-.75+d*.38;c.add(E.k,d%2?o:n,[0,Math.cos(g)*1.14,-Math.sin(g)*1.1],[-g,0,0],[.17,.72,.24])}if(e===5)for(let d=0;d<13;d++){let g=d*2.4,_=d/13,p=Math.sqrt(1-Math.pow(1-_*.55,2));h([Math.sin(g)*p*1.02,(1-_*.55)*1.03,Math.cos(g)*p*.95-.05],[n,o,l][d%3],.29)}if(e===6)for(let d of[1,-1]){for(let g=0;g<4;g++)h([d*(1.02+g*.05),.35-g*.36,.25],g%2?o:n,[.2,.22,.2],[0,0,d*(g%2?.4:-.4)]);h([d*1.18,-1,.25],"#ffffff",.13),h([d*1.18,-1.2,.25],l,[.14,.2,.14]),h([d*.45,.9,.3],n,[.5,.2,.4],[0,0,-d*.45])}if(e===7){for(let d of[1,-1])h([d*.36,1.1,.25],n,[.36,.24,.16],[0,0,d*.45]),h([d*.36,1.1,.38],o,[.2,.11,.06],[0,0,d*.45]);h([0,1.08,.32],l,.16)}if(e===8)for(let d=0;d<18;d++){let g=d/18*6.283,_=d%2?1.2:1.08;h([Math.sin(g)*_,Math.cos(g)*_*.98,-.12],d%2?o:n,[.32,.34,.28])}if(e===9){u(),h([.72,.82,.42+f],"#ff5d9e",.17);for(let d=0;d<5;d++){let g=d/5*6.283;h([.72+Math.sin(g)*.24,.82+Math.cos(g)*.24,.4+f],d%2?"#ffffff":"#ffe3f0",[.15,.15,.09])}}i.kit(c,[0,s,r],[t===1||t===2?-.05:0,0,0],a)}var mM=(i,t,e)=>Ip(e,()=>gM(i,t));function gM(i,t){let{c:e,h:n,hc:s}=dM(t),r=Oa[e]||Oa[0],a=Qe(r,"#ffffff",.6),o=Qe(r,"#000000",.3),l=new we,c=new we,h=new we,f=new we,u=(_,p,m,v=.05)=>{for(let M of[1,-1])l.add(E.s,cn,[M*m,_,p],[0,0,0],[v,v*1.2,v*.7]),l.add(E.sl,ke,[M*m+v*.3,_+v*.45,p+v*.5],[0,0,0],v*.3)},d=(_,p,m,v,M=r)=>{c.add(E.s,M,[_,m/2-.01,p],[0,0,0],[v,m*.6,v]).add(E.s,M,[-_,m/2-.01,-p],[0,0,0],[v,m*.6,v]),h.add(E.s,M,[-_,m/2-.01,p],[0,0,0],[v,m*.6,v]).add(E.s,M,[_,m/2-.01,-p],[0,0,0],[v,m*.6,v])};if(i===1){l.add(E.s,r,[0,.34,-.06],[0,0,0],[.2,.2,.32]).add(E.s,r,[0,.58,.28],[0,0,0],[.21,.2,.2]).add(E.s,a,[0,.52,.44],[0,0,0],[.11,.09,.12]).add(E.s,cn,[0,.56,.55],[0,0,0],[.045,.035,.03]).add(E.s,a,[0,.27,.1],[0,0,0],[.14,.14,.16]);for(let _ of[1,-1])l.add(E.s,o,[_*.2,.56,.25],[0,0,_*.25],[.06,.17,.1]);l.add(E.t,"#ff5a5f",[0,.45,.17],[1.1,0,0],[.15,.15,.15]).add(E.s,"#ff7a9a",[0,.45,.5],[.5,0,0],[.04,.06,.02]),u(.63,.44,.09),d(.12,.14,.24,.07),f.add(E.s,r,[0,.12,-.08],[-.6,0,0],[.05,.17,.05])}if(i===2){l.add(E.s,r,[0,.32,-.04],[0,0,0],[.17,.18,.3]).add(E.s,r,[0,.56,.26],[0,0,0],[.21,.18,.18]).add(E.s,a,[0,.5,.4],[0,0,0],[.09,.06,.06]).add(E.s,"#ff7a9a",[0,.53,.45],[0,0,0],.022);for(let _ of[1,-1]){l.add(E.k,r,[_*.13,.74,.24],[0,0,-_*.2],[.08,.16,.05]).add(E.k,"#ffb3c6",[_*.13,.73,.27],[0,0,-_*.2],[.045,.1,.03]);for(let p of[0,1])l.add(E.c,ke,[_*.17,.5+p*.04,.4],[0,0,Math.PI/2+_*(p?.15:-.1)],[.006,.2,.006])}for(let _ of[-.18,-.05,.08])l.add(E.s,o,[0,.47,_],[0,0,0],[.1,.04,.035]);u(.6,.41,.09,.048),d(.1,.15,.24,.055),f.add(E.s,r,[0,.2,-.06],[-.3,0,0],[.04,.26,.04]).add(E.s,o,[0,.43,-.13],[0,0,0],.05)}if(i===3){l.add(E.s,r,[0,.27,-.06],[0,0,0],[.2,.22,.26]).add(E.s,r,[0,.5,.17],[0,0,0],[.18,.17,.17]).add(E.s,"#ff8fab",[0,.49,.34],[0,0,0],.025).add(E.b,ke,[0,.41,.33],[0,0,0],[.05,.06,.02]);for(let _ of[1,-1])l.add(E.s,r,[_*.08,.82,.12],[-.15,0,-_*.12],[.055,.24,.045]).add(E.s,"#ffb3c6",[_*.08,.82,.155],[-.15,0,-_*.12],[.03,.17,.03]);u(.54,.31,.08),d(.1,.12,.16,.075),f.add(E.s,ke,[0,.02,-.02],[0,0,0],.09)}if(i===4){l.add(E.s,r,[0,.28,0],[0,0,0],[.24,.25,.26]).add(E.s,a,[0,.22,.1],[0,0,0],[.17,.17,.18]).add(E.s,"#ff8fab",[0,.34,.27],[0,0,0],.025);for(let _ of[1,-1])l.add(E.s,r,[_*.16,.5,.03],[0,0,0],[.07,.07,.04]).add(E.s,"#ffb3c6",[_*.16,.5,.06],[0,0,0],[.04,.04,.02]).add(E.s,a,[_*.13,.28,.22],[0,0,0],.08);u(.39,.23,.09,.042),d(.1,.09,.1,.055,"#ffb3c6"),f.add(E.s,r,[0,0,0],[0,0,0],.05)}if(i===5){l.add(E.s,r,[0,.36,0],[.25,0,0],[.17,.25,.17]).add(E.s,r,[0,.64,.06],[0,0,0],.15).add(E.k,"#ffb13d",[0,.62,.25],[1.9,0,0],[.05,.14,.05]).add(E.s,a,[0,.34,.1],[.2,0,0],[.12,.18,.1]);for(let _=0;_<3;_++)l.add(E.s,["#ff6b6b","#ffcf4a","#4aa8ff"][_],[0,.82-_*.03,-_*.06],[-.4-_*.3,0,0],[.03,.1,.03]);u(.67,.18,.08,.035),c.add(E.s,o,[.18,.42,-.03],[0,0,.2],[.04,.17,.11]),h.add(E.s,o,[-.18,.42,-.03],[0,0,-.2],[.04,.17,.11]),l.add(E.c,"#ffb13d",[.06,.06,0],[0,0,0],[.018,.14,.018]).add(E.c,"#ffb13d",[-.06,.06,0],[0,0,0],[.018,.14,.018]),f.add(E.s,"#4aa8ff",[0,-.05,-.12],[.8,0,0],[.07,.03,.2])}if(i===6){l.add(E.half,o,[0,.16,-.03],[0,0,0],[.3,.28,.34]).add(E.c,r,[0,.15,-.03],[0,0,0],[.31,.06,.35]);for(let _=0;_<5;_++){let p=_/5*6.28;l.add(E.s,r,[Math.sin(p)*.17,.34,-.03+Math.cos(p)*.19],[0,0,0],[.07,.04,.07])}l.add(E.s,r,[0,.43,-.03],[0,0,0],[.08,.03,.08]).add(E.s,r,[0,.3,.38],[0,0,0],[.13,.12,.13]),u(.34,.48,.06,.032),d(.2,.2,.13,.075),f.add(E.k,r,[0,-.05,-.05],[-1.8,0,0],[.04,.13,.04])}if(i===7){l.add(E.s,r,[0,.34,-.03],[0,0,0],[.2,.22,.28]).add(E.s,r,[0,.64,.2],[0,0,0],[.19,.17,.19]).add(E.s,r,[0,.58,.36],[0,0,0],[.12,.09,.1]).add(E.s,a,[0,.3,.1],[0,0,0],[.14,.17,.18]);for(let _ of[1,-1])l.add(E.k,"#ffcf4a",[_*.1,.84,.14],[-.3,0,-_*.2],[.04,.15,.04]);for(let _=0;_<4;_++)l.add(E.k4,"#ff8a5c",[0,.62-_*.05,-0-_*.1],[-.5,0,0],[.05,.13,.05]);u(.69,.34,.09,.045),d(.12,.12,.2,.08),c.add(E.s,"#ff8a5c",[.3,.5,-.08],[0,-.3,-.7],[.05,.22,.14]),h.add(E.s,"#ff8a5c",[-.3,.5,-.08],[0,.3,.7],[.05,.22,.14]),f.add(E.k,r,[0,-.04,-.14],[-1.7,0,0],[.08,.34,.08])}if(i===8){l.add(E.s,r,[0,.46,-.06],[0,0,0],[.19,.2,.31]).add(E.s,r,[0,.66,.2],[.5,0,0],[.11,.24,.12]).add(E.s,r,[0,.84,.32],[.4,0,0],[.14,.14,.2]).add(E.s,a,[0,.78,.47],[0,0,0],[.1,.08,.08]).add(E.k,"#ffd34d",[0,1.08,.34],[.25,0,0],[.035,.24,.035]),["#ff7ac2","#ffb13d","#7bd66f","#4aa8ff","#a06bff"].forEach((_,p)=>{l.add(E.s,_,[0,.98-p*.1,.2-p*.06],[0,0,0],[.06,.09,.09])});for(let _ of[1,-1])l.add(E.k,r,[_*.09,1,.27],[0,0,-_*.2],[.04,.11,.03]);u(.87,.44,.11,.042),d(.1,.16,.34,.058),["#ff7ac2","#a06bff","#4aa8ff"].forEach((_,p)=>f.add(E.s,_,[(p-1)*.05,0,-.06],[-.5,0,(p-1)*.2],[.045,.2,.06]))}let g={1:[.42,-.34],2:[.36,-.3],3:[.28,-.32],4:[.2,-.26],5:[.24,-.1],6:[.14,-.36],7:[.3,-.28],8:[.5,-.36]}[i]||[0,0];return pM(l,i,n,je[s]),{body:l.build(),la:c.build(),lb:h.build(),tail:f.build(),tp:g,H:({1:.85,2:.9,3:1.1,4:.6,5:.95,6:.5,7:1,8:1.3}[i]||.8)+(n?.12:0)}}var _M=new Sn({color:"#1a0f3a",transparent:!0,opacity:.2,depthWrite:!1}),xM=new jn(1,20).rotateX(-Math.PI/2),Dp=i=>{let t=new Me(xM,_M);return t.scale.setScalar(i),t.position.y=.045,t.renderOrder=1,t},Fi=(i,t=!0)=>{let e=new Me(i,xi);return e.castShadow=t,e},Mu=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Np=(i,t,e,n)=>{let s=(t-i+Math.PI*3)%(Math.PI*2)-Math.PI;return i+s*(1-Math.exp(-e*n))},Ba=class{constructor(t,e,n="",s){this.type=t,this.name=n,this.g=new pn;let r=mM(t,e,s);this.H=r.H,this.in=new pn;let a=Dp(.36);a.position.y=.04,this.g.add(this.in,a),this.body=Fi(r.body),this.la=Fi(r.la,!1),this.lb=Fi(r.lb,!1),this.tail=Fi(r.tail,!1),this.tail.position.set(0,r.tp[0],r.tp[1]),this.in.add(this.body,this.la,this.lb,this.tail),this.t=Math.random()*9,this.yaw=0,this.sp=0}update(t,e,n,s=1.15){this.t+=t;let r=this.g.position,a=e.x-r.x,o=e.z-r.z,l=Math.hypot(a,o);l>9&&r.set(e.x-.8,0,e.z-.5);let c=l>s?Math.min((l-s+.15)*4.5,6.5):0;this.sp=Mu(this.sp,c,9,t),l>.02&&this.sp>.05&&(r.x+=a/l*this.sp*t,r.z+=o/l*this.sp*t,this.yaw=Np(this.yaw,Math.atan2(a,o),10,t)),r.y=Mu(r.y,n?n(r.x,r.z):0,14,t),this.g.rotation.y=this.yaw;let h=Math.min(this.sp/3,1),f=this.t*13,u=this.type===3||this.type===4?Math.abs(Math.sin(f*.5))*.16*h:Math.abs(Math.sin(f))*.04*h;if(this.in.position.y=u+(this.type===5?h*(.35+Math.sin(f)*.06):0),this.type===5){let g=.25+Math.sin(this.t*(h>.2?26:2))*(h>.2?.7:.08);this.la.rotation.z=g*.5,this.lb.rotation.z=-g*.5}else this.type===7?(this.la.rotation.x=Math.sin(f)*.35*h,this.lb.rotation.x=-this.la.rotation.x):(this.la.rotation.x=Math.sin(f)*.5*h,this.lb.rotation.x=-Math.sin(f)*.5*h);this.tail.rotation.y=Math.sin(this.t*(h>.2?14:6))*.45;let d=1+Math.sin(this.t*2.4)*.018*(1-h);this.body.scale.set(1,d,1)}dispose(){this.g.removeFromParent();for(let t of[this.body,this.la,this.lb,this.tail])t.geometry.dispose()}},Rr=class{constructor(t,e){this.low=e,this.g=new pn,this.in=new pn,this.g.add(this.in,Dp(.6)),this.t=Math.random()*9,this.yaw=0,this.wantYaw=null,this.sp=0,this.em=null,this.emT=0,this.y=0,this.set(t)}set(t){if(this.P)for(let n of this.in.children.slice())n.removeFromParent(),n.geometry.dispose();let e=this.P=hM(t,this.low);this.look=t,this.H=e.H,this.body=Fi(e.body),this.eyes=Fi(e.eyes,!1),e.eyes.translate(0,-e.eyeY,0),this.eyes.position.y=e.eyeY,this.aL=Fi(e.armL,!1),this.aR=Fi(e.armR,t.d>0),this.aL.position.set(-e.ax,e.ay,0),this.aR.position.set(e.ax,e.ay,0),this.fL=Fi(e.foot,!1),this.fR=new Me(e.foot,xi),this.fL.position.set(-e.fx,.1,.05),this.fR.position.set(e.fx,.1,.05),this.in.add(this.body,this.eyes,this.aL,this.aR,this.fL,this.fR)}emote(t){this.em=t,this.emT=0}update(t,e=0,n=0){this.t+=t,this.sp=Mu(this.sp,e,12,t);let s=Math.min(this.sp/3.2,1),r=this.t*11,a=Math.sin(r),o=this.in,l=Math.abs(a)*.09*s,c=a*.07*s,h=0,f=1+Math.sin(this.t*2.3)*.016*(1-s),u=a*.8*s,d=this.look.d?-.35:-a*.8*s,g=-.12-.06*Math.sin(this.t*2.3),_=-g,p=a,m=-a,v=s;if(this.em){this.emT+=t;let S=this.emT;if(this.em==="wave")d=0,_=2.3+Math.sin(S*13)*.4,c+=Math.sin(S*6)*.05,S>1.7&&(this.em=null);else if(this.em==="jump"){let A=S/.55%1;l+=Math.sin(A*Math.PI)*.75,f*=1+.14*Math.sin(A*Math.PI*2),g=-1.5,_=1.5,S>1.1&&(this.em=null)}else if(this.em==="dance"){let A=S*7;l+=Math.abs(Math.sin(A))*.16,c+=Math.sin(A)*.2,h=Math.sin(A*.5)*.9,g=-1.3-Math.sin(A)*.8,_=1.3-Math.sin(A)*.8,S>3.6&&(this.em=null)}else this.em==="spin"?(h=S*9,l+=Math.sin(Math.min(S/1.4,1)*Math.PI)*.4,g=-1.4,_=1.4,S>1.4&&(this.em=null)):this.em==="sad"&&(f*=.93,c+=Math.sin(S*3)*.06,u=-.2,S>2&&(this.em=null))}l+=n,n>.05&&(g=-1.7,_=1.7),o.position.y=l,o.rotation.set(0,h,c),o.scale.set(2-f,f,2-f),this.aL.rotation.set(u,0,g),this.aR.rotation.set(d,0,_),this.fL.position.y=.1+Math.max(0,p)*.13*v,this.fL.position.z=.05+Math.cos(r)*.13*v,this.fR.position.y=.1+Math.max(0,m)*.13*v,this.fR.position.z=.05-Math.cos(r)*.13*v;let M=this.t*.31%1;this.eyes.scale.y=M>.965?.12:1,this.wantYaw!=null&&(this.yaw=Np(this.yaw,this.wantYaw,11,t)),this.g.rotation.y=this.yaw}dispose(){this.g.removeFromParent();for(let t of this.in.children)t.geometry.dispose()}};var hn=(i,t,e)=>"#"+new qt(i).lerp(new qt(t),e).getHexString(),bu=23,Xe=[{id:3,n:3,g:"odd",x:-9.5,z:3.5,r:2.5},{id:4,n:4,g:"odd",x:9.5,z:3.5,r:2.9}],Up=[[-4.6,8.4],[4.6,8.4],[-11.6,10.4],[11.6,10.4],[-6,14.4],[6,14.4]];function Op(i){Xe.length===2&&i.forEach((t,e)=>Xe.push({id:11+e,n:2,g:t,x:Up[e][0],z:Up[e][1],r:1.75}))}function vM(i,t,e){let n=e==="h3"?["#4ee6cf","#ffd34d","#ff8fd0","#8fb0ff","#ff9a5c","#a5f07a"]:["#ff7b6b","#4aa8e8","#ef6fa5","#5fb35a","#ffb13d","#9b7bff"];Xe.filter(s=>s.n===2).forEach((s,r)=>{let a=n[r%6],o=e==="h3"?"#3b2a80":"#fffbe8";i.add(E.c,a,[s.x,.05,s.z],[0,0,0],[s.r,.1,s.r]).add(E.c,o,[s.x,.07,s.z],[0,0,0],[s.r*.86,.1,s.r*.86]),(e==="h3"?t:i).add(E.tt,a,[s.x,.13,s.z],[Math.PI/2,0,0],[s.r*.6,s.r*.6,.6]);for(let l of[1,-1])(e==="h3"?t:i).add(E.d,a,[s.x+l*.85,.135,s.z],[-Math.PI/2,0,0],.42);for(let l of[1,-1])i.add(E.c,hn(a,"#000000",.2),[s.x+l*.95,.85,s.z-s.r-.1],[0,0,0],[.07,1.7,.07]).add(E.s,"#ffd34d",[s.x+l*.95,1.75,s.z-s.r-.1],[0,0,0],.14);i.add(_e(2.1,.62,.14,.16),a,[s.x,1.38,s.z-s.r-.1])})}var Oi=[{x:-8,z:-6.5,r:1.5},{x:8,z:-6.5,r:1.5}],Fp={x:0,z:-15.2};function Bp(i,t){return Math.abs(i)<2&&t<-10.4&&t>-17?t<-13?1.5:Math.ceil((-10.4-t)/.52)*.3:0}var Us={h3:[[0,1,1.75]],hadar:[[0,1,1.65]]};function zp(i){let t=document.createElement("canvas");t.width=4,t.height=256;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);i.forEach(([r,a])=>n.addColorStop(r,a)),e.fillStyle=n,e.fillRect(0,0,4,256);let s=new pr(t);return s.colorSpace=an,s}function yM(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createRadialGradient(128,128,4,128,128,128);n.addColorStop(0,"#fff"),n.addColorStop(.3,i[0]),n.addColorStop(1,i[1]),e.fillStyle=n,e.fillRect(0,0,256,256),e.translate(128,128),e.lineCap="round";for(let r=0;r<5;r++){e.rotate(Math.PI*2/5),e.beginPath();for(let a=6;a<128;a+=3){let o=a*.03;e.lineTo(Math.cos(o)*a,Math.sin(o)*a)}e.strokeStyle="rgba(255,255,255,.55)",e.lineWidth=9,e.stroke()}let s=new pr(t);return s.colorSpace=an,s}function kp(i){let t=new pn,e=new we;e.add(E.t,i.ring,[0,1.75,0],[0,0,0],[1.5,1.7,1.3]);for(let r=0;r<10;r++){let a=r/10*6.283;e.add(i.id==="hadar"?E.s:E.oct,i.gems[r%i.gems.length],[Math.sin(a)*1.5,1.75+Math.cos(a)*1.7,.1],[0,0,a],i.id==="hadar"?.21:[.16,.26,.16])}let n=new Me(e.build(),xi);n.castShadow=!0;let s=new Me(new jn(1.42,40),new Sn({map:yM(i.swirl),side:bn}));return s.position.y=1.75,s.scale.y=1.13,t.add(n,s),t.userData.spin=s,t}var Gp={h3:{id:"h3",ring:"#6b56ff",gems:["#5ef2d6","#ff7ac2","#ffd34d"],swirl:["#7df5e3","#5a2bd6"],sky:[[0,"#120a3a"],[.45,"#3b1f86"],[.75,"#b04fb0"],[1,"#ff9e8a"]],fog:"#7a3fa3",hemi:["#cfc4ff","#54308a",1.75],sun:["#ffe3c4",2.3],wall:"#8f7bff",stairs:"#7d69e8"},hadar:{id:"hadar",ring:"#ff9a2e",gems:["#ffd23e","#ff7b2e","#8fd14f"],swirl:["#fff0a0","#ff8a1e"],sky:[[0,"#4fb7f5"],[.55,"#a9e2fb"],[1,"#fff3cf"]],fog:"#cdeefb",hemi:["#ffffff","#9bc76a",1.9],sun:["#fff0cf",2.5],wall:"#ffc46b",stairs:"#f0b873"}};function Vp(i,t,e){let n=new Es(t.hemi[0],t.hemi[1],t.hemi[2]),s=new Rs(t.sun[0],t.sun[1]);s.position.set(7,14,8),s.castShadow=!0,s.shadow.mapSize.set(1024,1024);let r=s.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=1,r.far=44,s.shadow.bias=-.0012,s.shadow.normalBias=.03,i.add(n,s,s.target),i.userData.sun=s}function Hp(i,t,e,n,s){let r=new jn(s,72,0,Math.PI*2);i.add(r,t,[0,0,0],[-Math.PI/2,0,0]);let a=72,o=[],l=[],c=[[s,0],[s+.35,-.35],[s,-1],[s*.86,-3],[s*.55,-7],[s*.2,-11],[0,-12.5]],h=Ui(5),f=[];for(let d=0;d<a;d++)f.push(.9+h()*.2);c.forEach(([d,g],_)=>{for(let p=0;p<a;p++){let m=p/a*6.2832,v=_>2?f[p*(_+3)%a]:1;o.push(Math.sin(m)*d*v,g*(_>2?f[p*_%a]:1),Math.cos(m)*d*v)}});for(let d=0;d<c.length-1;d++)for(let g=0;g<a;g++){let _=d*a+g,p=d*a+(g+1)%a;l.push(_,_+a,p,p,_+a,p+a)}let u=new Ne;u.setAttribute("position",new oe(o,3)),u.setIndex(l),u.computeVertexNormals(),i.add(u,(d,g)=>g>-1.2?e:hn(n,"#000000",Math.min(-g/26,.45)))}function MM(i,t,e){for(let n=0;n<5;n++)i.add(_e(4,.3,.54,.05),n%2?e:t,[0,.15+n*.3,-10.66-n*.52]);for(let n=1;n<5;n++)i.add(E.b,hn(t,"#000000",.15),[0,n*.3/2,-10.66-n*.52],[0,0,0],[3.9,n*.3,.5]);i.add(_e(4.6,1.5,4.2,.1),t,[0,.749,-15.1]);for(let n of[1,-1]){i.add(E.c,e,[n*2.1,.9,-10.5],[0,0,0],[.13,1.8,.13]).add(E.s,"#ffd34d",[n*2.1,1.9,-10.5],[0,0,0],.2).add(E.c,e,[n*2.1,2.1,-13.1],[0,0,0],[.13,1.6,.13]).add(E.s,"#ffd34d",[n*2.1,3,-13.1],[0,0,0],.2).add(E.c,e,[n*2.1,2.15,-11.8],[.5,0,0],[.07,.07,.07]);let s=Math.hypot(2.6,1.1);i.add(E.c,e,[n*2.1,2.2,-11.8],[-(Math.PI/2-Math.atan2(1.1,2.6)),0,0],[.07,s,.07])}}var Wp=(i,t,e,n,s,r=.06,a=1)=>{let o={3:[[-.35,.8,.35,.8],[.35,.8,.35,0],[-.15,0,.35,0],[.35,0,.35,-.8],[-.35,-.8,.35,-.8]],4:[[-.4,.8,-.4,0],[-.4,0,.4,0],[.4,.8,.4,-.8]]}[t];for(let[l,c,h,f]of o){let u=Math.hypot(h-l,f-c);i.add(_e(.22,u+.22,.1,.09),e,[n+(l+h)/2*a,r,s-(c+f)/2*a],[-Math.PI/2,0,-Math.atan2(h-l,f-c)],a)}};function SM(i,t,e,n){let s="#8fd46a",r="#7cc65c",a="#f6dfa4";Hp(i,s,"#6fbb51","#b98552",bu);for(let v=0;v<26;v++){let M=n()*6.3,S=4+n()*17;i.add(E.d,n()<.5?r:"#9bdc76",[Math.sin(M)*S,.006+v*3e-4,Math.cos(M)*S],[-Math.PI/2,0,n()*6],[1.4+n()*2.4,1+n()*1.7,1])}i.add(new Ts(4.2,5.7,60),a,[0,.02,1],[-Math.PI/2,0,0]),i.add(E.b,a,[0,.001,-7.4],[0,0,0],[2.6,.045,6.4]);for(let v of[1,-1])i.add(E.b,a,[v*6.6,.001,2.3],[0,-v*.18,0],[3.4,.042,1.5]);let o=new we;o.add(E.half,"#ff9326",[0,1.7,1],[Math.PI,0,0],[2.25,1.75,2.25]).add(E.c,"#fff1cf",[0,1.69,1],[0,0,0],[2.25,.07,2.25]).add(E.c,"#ffb13d",[0,1.72,1],[0,0,0],[2,.08,2]);for(let v=0;v<9;v++){let M=v/9*6.283;o.add(E.s,"#ffc65c",[Math.sin(M)*1.22,1.74,1+Math.cos(M)*1.22],[0,M,0],[.34,.07,.72])}o.add(E.c,"#ff5d73",[.75,2.9,.7],[0,0,-.28],[.13,3.1,.13]);for(let v=0;v<5;v++)o.add(E.c,"#ffffff",[.75-0+(-1.1+v*.55)*.28,2.9+(-1.1+v*.55),.7],[0,0,-.28],[.137,.2,.137]);o.add(E.c,"#ff5d73",[1.45,4.45,.7],[0,0,-1.3],[.13,.8,.13]);let l=new Me(new we().kit(o,[0,0,.3],[0,0,0],.7).build(),xi);l.castShadow=l.receiveShadow=!0,l.userData.mid=1;for(let v of Xe.filter(M=>M.n>2)){let M=v.id===3?["#ff9326","#fff1cf","#ffb547"]:["#f2cf1d","#fffbe0","#ffe867"];i.add(E.c,M[0],[v.x,.05,v.z],[0,0,0],[v.r,.1,v.r]).add(E.c,M[1],[v.x,.06,v.z],[0,0,0],[v.r*.93,.1,v.r*.93]);for(let S=0;S<10;S++){let A=S/10*6.283,y=new Pn(1,1,1,8,1,!1,-.27,.54);i.add(y,M[2],[v.x+Math.sin(A)*.18,.075,v.z+Math.cos(A)*.18],[0,A,0],[v.r*.78,.1,v.r*.78])}Wp(i,v.id,"#3c7a3a",v.x,v.z,.17,1.15)}for(let v of Oi){i.add(E.t,"#3aa7e8",[v.x,.3,v.z],[Math.PI/2,0,0],[v.r,v.r,1.1]).add(E.c,"#2b3a67",[v.x,.28,v.z],[0,0,0],[v.r*.97,.08,v.r*.97]).add(E.d,"#ffffff",[v.x,.33,v.z],[-Math.PI/2,0,0],.5);for(let M=0;M<6;M++){let S=M/6*6.28;i.add(E.c,"#ffffff",[v.x+Math.sin(S)*v.r,.13,v.z+Math.cos(S)*v.r],[0,0,0],[.07,.28,.07])}}let c=(v,M,S,A)=>{let y=new we;y.add(E.tap,"#9a6a3e",[0,.9,0],[0,0,0],[.24,1.9,.24]);let x=["#3f9d4a","#4fb257","#38913f"];[[0,2.6,0,1.25],[.75,2.2,.3,.85],[-.75,2.25,.2,.9],[.1,2.2,.8,.8],[0,3.35,-.05,.8]].forEach(([b,I,C,D],O)=>y.add(E.ico,x[O%3],[b,I,C],[O,O*2,0],D));for(let b=0;b<9;b++){let I=b*2.4,C=1.9+b*7%10/7;y.add(E.sl,A,[Math.sin(I)*1.62*(1-(C-1.9)*.26),C,Math.cos(I)*1.45*(1-(C-1.9)*.26)+.15],[0,0,0],.19)}i.kit(y,[v,0,M],[0,n()*6,0],S)},h=["#ff8c1a","#ffe23b","#ff8c1a","#b8e04a"],f=0;for(let v=-2.25;v<=2.25;v+=.3){let M=Math.PI+v;if(Math.abs(v)<.22)continue;let S=20.6+n()*1.2;c(Math.sin(M)*S,Math.cos(M)*S,1+n()*.35,h[f++%4])}for(let[v,M]of[[-15,-3],[15,-3],[-5.5,-12.5],[5.5,-12.5]])c(v,M,1,h[f++%4]),Us.hadar.push([v,M,.7]);for(let v=-.9;v<=.9;v+=.16)i.add(E.ico,n()<.5?"#4fb257":"#3f9d4a",[Math.sin(v)*21.6,.25,Math.cos(v)*21.6],[v,v,0],[.9,.6,.8]),i.add(E.sl,h[f++%4],[Math.sin(v)*(21.6-.6),.55,Math.cos(v)*(21.6-.6)],[0,0,0],.14);[[-15.5,-10.5,"#ffe2b8","#ff7d5c"],[15.5,-10.5,"#d9f0ff","#4aa8e8"],[-18,3,"#ffe0ec","#ef6fa5"],[18,3,"#e9f7d2","#5fb35a"]].forEach(([v,M,S,A])=>{let y=new we;y.add(_e(3,2.3,2.6,.18),S,[0,1.15,0]).add(E.k4,A,[0,3,0],[0,Math.PI/4,0],[2.6,1.7,2.4]).add(_e(.8,1.35,.1,.3),hn(A,"#000000",.25),[0,.68,1.31]).add(E.sl,"#ffd34d",[.25,.7,1.4],[0,0,0],.06);for(let x of[1,-1])y.add(E.c,"#ffffff",[x*.95,1.4,1.3],[Math.PI/2,0,0],[.36,.06,.36]).add(E.c,"#8fdcff",[x*.95,1.4,1.32],[Math.PI/2,0,0],[.27,.06,.27]);y.add(E.b,hn(A,"#ffffff",.3),[.9,3.2,-.3],[0,0,0],[.4,1.2,.4]),i.kit(y,[v,0,M],[0,Math.atan2(-v,2-M),0],1.15),Us.hadar.push([v,M,2.1])});let u=0,d=12.2;i.add(E.b,"#ffffff",[u,.03,d],[0,.3,0],[3.4,.05,2.6]);for(let v=0;v<4;v++)for(let M=0;M<3;M++)if((v+M)%2){let S=-1.27+v*.85,A=-.87+M*.87,y=Math.cos(.3),x=Math.sin(.3);i.add(E.b,"#ff7b7b",[u+S*y+A*x,.045,d-S*x+A*y],[0,.3,0],[.85,.05,.87])}i.add(E.half,"#e8546a",[u-.5,.07,d-.2],[0,0,0],[.55,.4,.38]).add(E.s,"#ffb13d",[u+.6,.25,d+.3],[0,0,0],.2).add(E.s,"#ffe23b",[u+1,.22,d-.1],[0,0,.4],[.24,.17,.17]);for(let[v,M,S]of[[-1,17.6,.3],[1,17.9,-.4]]){i.add(_e(1.1,.6,.8,.05),"#c98b4f",[v,.32,M],[0,S,0]);for(let A=0;A<7;A++)i.add(E.sl,h[A%2],[v-.33+A%4*.22,.66+(A>3?.13:0),M-.16+A%3*.16],[0,0,0],.16);Us.hadar.push([v,M,.75])}for(let v=0;v<70;v++){let M=n()*6.3,S=6.5+n()*14,A=Math.sin(M)*S,y=Math.cos(M)*S;if(Math.abs(A)<2.4&&y<-8||Xe.some(b=>Math.hypot(A-b.x,y-b.z)<b.r+.3)||Oi.some(b=>Math.hypot(A-b.x,y-b.z)<2))continue;let x=["#ffffff","#ff8fc0","#ffe14a","#b690ff"][v%4];i.add(E.c6,"#4fa64a",[A,.11,y],[0,0,0],[.02,.22,.02]);for(let b=0;b<5;b++){let I=b/5*6.28;i.add(E.sl,x,[A+Math.sin(I)*.09,.24,y+Math.cos(I)*.09],[0,0,0],[.065,.035,.065])}i.add(E.sl,"#ffb13d",[A,.26,y],[0,0,0],.045)}["#ff7b7b","#ffb35c","#ffe56b","#8fdc7a","#74c6ff","#b690ff"].forEach((v,M)=>t.add(new Qn(30-M*1.1,.56,6,60,Math.PI),v,[4,-8,-42]));let g=new we;for(let v=0;v<11;v++){let M=n()*6.3,S=30+n()*16,A=Math.sin(M)*S,y=-Math.abs(Math.cos(M)*S)-4,x=5+n()*9;for(let b=0;b<4;b++)g.add(E.sl,"#ffffff",[A+(b-1.5)*1.7,x+b%2*.7,y],[0,0,0],[1.9,1.15,1.2])}let _=new Me(g.build(),new Sn({vertexColors:!0,transparent:!0,opacity:.93,fog:!1}));e.push(v=>{_.position.x=Math.sin(v*.05)*4});let p=[];for(let v=0;v<14;v++){let M=new Me(E.sl,bM);M.userData.p=v/14,p.push(M)}e.push(v=>{for(let M of p){let S=(M.userData.p+v*.42)%1,A=M.userData.p*44;M.position.set(Math.sin(A)*S*1.15,1.3+Math.sin(S*Math.PI)*1.5-S*.1,1+Math.cos(A)*S*1.15),M.scale.setScalar(.12*(1-S*.5))}});let m=[];for(let v=0;v<7;v++){let M=new pn,S=new Sn({color:["#ff8fc0","#ffe14a","#8fd0ff","#c9a2ff"][v%4],side:bn}),A=new Me(fc,S),y=new Me(fc,S);y.rotation.y=Math.PI,M.add(A,y),M.userData={a:v*1.7,r:4+v*1.9,w1:A,w2:y},m.push(M)}return e.push(v=>{for(let M of m){let S=M.userData,A=v*.25+S.a;M.position.set(Math.sin(A)*S.r,1.3+Math.sin(v*1.3+S.a)*.5,Math.cos(A*1.3)*S.r+1),M.rotation.y=A;let y=Math.sin(v*14+S.a)*.9;S.w1.rotation.z=y,S.w2.rotation.z=y}}),p.forEach(v=>v.userData.mid=1),[l,_,...p,...m]}var bM=new Ki({color:"#ffb02e",roughness:.2,emissive:"#ff8a00",emissiveIntensity:.35}),fc=new jn(.16,10);fc.rotateX(-Math.PI/2);fc.translate(.15,0,0);function wM(i,t,e,n){Hp(i,"#6a51c9","#8b6cf0","#5a3a8f",bu);for(let y=0;y<30;y++){let x=n()*6.3,b=3+n()*18;i.add(E.d,n()<.5?"#614ac0":"#7760d8",[Math.sin(x)*b,.006+y*3e-4,Math.cos(x)*b],[-Math.PI/2,0,n()*6],[1.2+n()*2.2,1+n()*1.8,1])}let s=(y,x,b,I)=>i.add(E.c6,I,[y,.03,x],[0,n()*.3,0],[b,.07,b]);for(let y=0;y<30;y++){let x=y/30*6.283;s(Math.sin(x)*5,1+Math.cos(x)*5,.5,y%2?"#a996ff":"#9480f5")}for(let y=0;y<6;y++)s(.5,-5-y*.92,.5,"#a996ff"),s(-.5,-5.4-y*.92,.5,"#9480f5");for(let y of[1,-1])for(let x=0;x<3;x++)s(y*(5.9+x*0+x*.4),2+x*.5,.42,"#a996ff");let r=new we;r.add(E.tap,"#4a358f",[0,.35,1],[0,0,0],[2.5,.7,2.5]).add(E.tap,"#7b62e0",[0,.85,1],[0,0,0],[1.8,.35,1.8]);let a=(y,x,b,I,C,D,O,F=0,B=0)=>{y.add(new Pn(D*.9,D,C*.7,6),(q,V)=>hn(O,"#ffffff",Math.min(Math.max((V-b)/C,0),1)*.45),[x,b+C*.35,I],[F,0,B]);let H=new L(0,C*.35+C*.15,0).applyEuler(new In(F,0,B));y.add(new di(D*.9,C*.3,6),hn(O,"#ffffff",.5),[x+H.x,b+C*.35+H.y,I+H.z],[F,0,B])};a(r,0,1,1,3.4,.7,"#4ee6cf"),a(r,.8,.9,1.3,1.9,.42,"#ff7ac2",.15,-.35),a(r,-.8,.9,1.2,2.1,.42,"#8fb0ff",.1,.35),a(r,.1,.9,1.9,1.5,.34,"#ffd34d",.45,0);let o=new Me(new we().kit(r,[0,0,.3],[0,0,0],.7).build(),xi);o.castShadow=o.receiveShadow=!0,o.userData.mid=1;let l=new Me(E.tt,new Sn({color:"#9ffcec"})),c=new Me(E.tt,new Sn({color:"#ffb3e0"}));l.scale.set(1,1,.5),c.scale.set(1.25,1.25,.5);for(let y of[l,c])y.position.set(0,2.5,1);e.push(y=>{l.rotation.set(1.3+Math.sin(y*.6)*.25,y*.5,0),c.rotation.set(1.7+Math.cos(y*.5)*.3,-y*.4,.3)});for(let y of Xe.filter(x=>x.n>2)){let x=y.id===3?"#4ee6cf":"#ff8fd0";i.add(E.c,"#3b2a80",[y.x,.05,y.z],[0,0,0],[y.r,.1,y.r]).add(E.c,"#4c38a0",[y.x,.07,y.z],[0,0,0],[y.r*.86,.1,y.r*.86]),t.add(E.tt,x,[y.x,.13,y.z],[Math.PI/2,0,0],[y.r*.95,y.r*.95,1]);for(let b=0;b<y.id;b++){let I=b/y.id*6.283+Math.PI/y.id;t.add(E.d,x,[y.x+Math.sin(I)*y.r*.66,.125,y.z+Math.cos(I)*y.r*.66],[-Math.PI/2,0,0],.28)}Wp(t,y.id,x,y.x,y.z,.14,.9)}for(let y of Oi){i.add(E.t,"#ffd34d",[y.x,.28,y.z],[Math.PI/2,0,0],[y.r,y.r,1.1]).add(E.c,"#2a1c66",[y.x,.25,y.z],[0,0,0],[y.r*.97,.08,y.r*.97]),t.add(E.tt,"#ffe89a",[y.x,.31,y.z],[Math.PI/2,0,0],.9).add(E.star,"#ffe89a",[y.x,.31,y.z],[-Math.PI/2,0,0],[.42,.42,.1]);for(let x=0;x<6;x++){let b=x/6*6.28;i.add(E.c,"#8b6cf0",[y.x+Math.sin(b)*y.r,.12,y.z+Math.cos(b)*y.r],[0,0,0],[.08,.26,.08])}}let h=(y,x,b,I)=>{i.add(E.tap,"#e9defc",[y,.7*b,x],[0,0,0],[.2*b,1.4*b,.2*b]).add(E.half,I,[y,1.3*b,x],[0,0,0],[.95*b,.75*b,.95*b]).add(E.c,hn(I,"#ffffff",.6),[y,1.3*b,x],[0,0,0],[.93*b,.05*b,.93*b]);for(let C=0;C<6;C++){let D=C*1.05+.3;t.add(E.sl,"#fff3c4",[y+Math.sin(D)*.62*b,1.78*b,x+Math.cos(D)*.62*b],[0,0,0],.11*b)}t.add(E.sl,"#fff3c4",[y,2.04*b,x],[0,0,0],.15*b)},f=["#ff6fae","#4aa8ff","#ff9a5c","#3ecfb0"],u=0;for(let y=-2.25;y<=2.25;y+=.27){let x=Math.PI+y;if(Math.abs(y)<.2)continue;let b=20.4+n()*1.4,I=Math.sin(x)*b,C=Math.cos(x)*b;if(u%2)h(I,C,1.5+n()*.9,f[u%4]);else{let D=["#4ee6cf","#8fb0ff","#ff7ac2","#ffd34d"][u/2%4|0];a(i,I,-.1,C,2.6+n()*2,.5,D,(n()-.5)*.3,(n()-.5)*.4),a(i,I+.7,-.1,C+.4,1.4,.3,D,.1,-.4),a(i,I-.6,-.1,C+.3,1.7,.32,D,.1,.35)}u++}for(let[y,x]of[[-15,-3],[15,-3],[-5.6,-12.3],[5.6,-12.3]])h(y,x,1.35,f[u++%4]),Us.h3.push([y,x,.6]);for(let y=-.9;y<=.9;y+=.17)i.add(E.ico,n()<.5?"#8b6cf0":"#5a3fb8",[Math.sin(y)*21.8,.15,Math.cos(y)*21.8],[y*3,y,0],[.8,.5,.6]);[[-15.5,-10.5,"#ff8fd0"],[-18,3,"#ffd34d"],[18,3,"#4ee6cf"]].forEach(([y,x,b])=>{let I=new we;I.add(E.c,"#e8e2ff",[0,.55,0],[0,0,0],[2,1.1,2]).add(E.half,b,[0,1.1,0],[0,0,0],[2,1.8,2]).add(E.t,"#ffffff",[0,1.1,0],[Math.PI/2,0,0],[2,2,1]).add(_e(1,1.4,.3,.45),"#3b2a80",[0,.7,1.95]).add(E.c,"#9aa3b5",[0,3.2,0],[0,0,0],[.04,.8,.04]).add(E.s,"#ff5a7a",[0,3.65,0],[0,0,0],.15);for(let C of[1,-1])I.add(E.s,"#fff3c4",[C*1.15,1.75,1.22],[0,0,0],.34);i.kit(I,[y,0,x],[0,Math.atan2(-y,2-x),0],1.1),Us.h3.push([y,x,2.3])});{let y=new we;y.add(E.s,"#f4f0ff",[0,2.5,0],[0,0,0],[1,2.4,1]).add(E.k,"#ff5a7a",[0,4.55,0],[0,0,0],[.62,1,.62]).add(E.c,"#4aa8ff",[0,3.1,.75],[Math.PI/2,0,0],[.36,.4,.36]).add(E.t,"#ffd34d",[0,3.1,.95],[0,0,0],[.38,.38,.5]);for(let x=0;x<4;x++){let b=x/4*6.283+.78;y.add(E.s,"#ff5a7a",[Math.sin(b)*1,.85,Math.cos(b)*1],[0,b,0],[.1,.95,.42])}i.kit(y,[15.5,0,-10.5],[0,-.6,0],1.25),Us.h3.push([15.5,-10.5,1.8])}let d=new we;d.add(E.s,(y,x)=>["#ff9d7a","#ffb98a","#ff8a80","#ffc79a"][Math.abs(Math.floor(x*1.3+Math.sin(y)*.2))%4],[0,0,0],[0,0,.3],5.6).add(new Ts(7,10,70),"#ffd9b0",[0,0,0],[-1.25,.25,0]).add(new Ts(10.3,11,70),"#ffb3d6",[0,0,0],[-1.25,.25,0]);let g=new Me(d.build(),new Ki({vertexColors:!0,side:bn,roughness:1,fog:!1}));g.position.set(-17,13,-46);let _=[];for(let y=0;y<420;y++){let x=n()*6.3,b=n()*1.3,I=80;_.push(Math.sin(x)*Math.cos(b)*I,Math.sin(b)*I-6,Math.cos(x)*Math.cos(b)*I)}let p=new Ne;p.setAttribute("position",new oe(_,3));let m=new fr(p,new Ss({color:"#fff6df",size:2.6,sizeAttenuation:!1,fog:!1}));e.push(y=>{m.rotation.y=y*.006});let v=[];for(let y=0;y<6;y++){let x=new we,b=1+n()*1.3;x.add(E.ico,"#5a3fb8",[0,-.6,0],[0,0,0],[1.5*b,1.1*b,1.3*b]).add(E.c,"#8b6cf0",[0,0,0],[0,0,0],[1.45*b,.35,1.3*b]),a(x,0,.1,0,1.3*b,.25*b,["#4ee6cf","#ff7ac2","#ffd34d"][y%3]);let I=new Me(x.build(),xi),C=Math.PI+(y-2.5)*.42;I.position.set(Math.sin(C)*(31+n()*6),2+n()*6,Math.cos(C)*(31+n()*6));let D=I.position.y;e.push(O=>{I.position.y=D+Math.sin(O*.5+y*2)*.6,I.rotation.y=O*.06+y}),v.push(I)}let M=new Ne,S=new Float32Array(180);for(let y=0;y<60;y++){let x=n()*6.3,b=n()*20;S[y*3]=Math.sin(x)*b,S[y*3+1]=.4+n()*3.4,S[y*3+2]=Math.cos(x)*b}M.setAttribute("position",new Ke(S,3));let A=new fr(M,new Ss({color:"#b8fff0",size:.11,transparent:!0,opacity:.9}));return e.push(y=>{A.position.y=Math.sin(y*.7)*.35,A.rotation.y=y*.02}),l.userData.mid=c.userData.mid=1,[o,l,c,g,m,A,...v]}function Xp(i){let t=Gp[i],e=new Zi;e.background=zp(t.sky),e.fog=new ta(t.fog,34,80),Vp(e,t,15);let n=new we,s=new we,r=[],a=Ui(i==="h3"?11:7),o=(i==="h3"?wM:SM)(n,s,r,a);MM(n,t.stairs,hn(t.stairs,"#ffffff",.35)),vM(n,s,i);let l=new Me(n.build(),xi);l.receiveShadow=!0,l.castShadow=!0;let c=new Me(s.build(),yu);e.add(l,c,...o);let h=kp(t);h.position.set(Fp.x,1.5,Fp.z-.6),e.add(h),r.push(d=>{h.userData.spin.rotation.z=-d*1.1});let f=Us[i],u=o.filter(d=>d.userData.mid);return{scene:e,update:d=>{for(let g of r)g(d)},mid(d){for(let g of u)g.visible=d},fix(d){for(let[p,m,v]of f){let M=d.x-p,S=d.z-m,A=Math.hypot(M,S),y=v+.45;if(A<y){let x=y/(A||.01);d.x=p+M*x,d.z=m+S*x}}d.z<-10.2&&Math.abs(d.x)<2.6&&(Math.abs(d.x)>1.75&&(d.x=Math.sign(d.x)*(Math.abs(d.x)<2.1?1.75:2.65)),d.z<-15.3&&(d.z=-15.3));let g=Math.hypot(d.x,d.z),_=bu-3.2;return g>_&&(d.x*=_/g,d.z*=_/g),d}}}var Ir={wall:["#8f7bff","#ffb38a","#8fd6c0","#8fc4ff","#ff9fc6","#ffe08a","#b9a3ff","#c9d3e0"],floor:["#e0b17c","#c98d5c","#f1e6d6","#9fb7d9","#d9a5c9","#a9cf9a"],items:["בלונים","דגל","אוהל","כדורסל","פסל כוכב","צמח"]};function wu(i,t){let e=Gp[i],n=new Zi;n.background=zp(e.sky),n.fog=null,Vp(n,e,9);let s=new we,r=new we,a=Ir.wall[t.w]||e.wall,o=Ir.floor[t.f]||"#e0b17c",l=hn(a,"#000000",.12),c=hn(a,"#ffffff",.65),h=v=>t.i>>v&1;s.add(_e(6.4,.5,5.4,.08),hn(o,"#000000",.25),[0,-.27,0]);for(let v=0;v<8;v++)s.add(E.b,v%2?o:hn(o,"#ffffff",.12),[-2.8+v*.8,-.01,0],[0,0,0],[.78,.05,5.36]);s.add(_e(6.4,3.9,.3,.08),a,[0,1.9,-2.7]).add(E.b,c,[0,.16,-2.52],[0,0,0],[6.3,.3,.06]),s.add(_e(5.4,3.9,.3,.08),l,[-3.2,1.9,0],[0,Math.PI/2,0]).add(E.b,c,[-3.02,.16,0],[0,0,0],[.06,.3,5.3]),s.add(_e(1.7,1.5,.16,.3),"#ffffff",[1.5,2.3,-2.55]),r.add(_e(1.42,1.22,.04,.22),i==="h3"?"#4a2aa0":"#9fdcff",[1.5,2.3,-2.45]),i==="h3"?r.add(E.s,"#ffb08a",[1.25,2.5,-2.43],[0,0,0],[.26,.26,.02]).add(E.sl,"#fff",[1.8,2.55,-2.42],[0,0,0],.035).add(E.sl,"#fff",[1.95,2.1,-2.42],[0,0,0],.03):r.add(E.s,"#ffe14a",[1.2,2.55,-2.43],[0,0,0],[.2,.2,.02]).add(E.s,"#7ccf5c",[1.55,1.85,-2.43],[0,0,0],[.6,.16,.02]),s.add(E.b,"#ffffff",[1.5,2.3,-2.42],[0,0,0],[.06,1.3,.05]).add(E.b,"#ffffff",[1.5,2.3,-2.42],[0,0,0],[1.5,.06,.05]);let f=i==="h3"?"#4bc8c0":"#ff9a3d";s.add(_e(1.7,.45,2.6,.1),"#fff6e6",[-2.1,.3,-1.2]).add(_e(1.66,.34,1.75,.16),f,[-2.1,.6,-.75]).add(_e(1.2,.3,.6,.14),"#ffffff",[-2.1,.68,-2.05]).add(_e(1.8,1.3,.2,.3),hn(f,"#000000",.15),[-2.1,.65,-2.5]),s.add(_e(1.5,.1,.4,.03),"#fff6e6",[-.35,2.45,-2.4]),["#ff6b6b","#ffcf4a","#4aa8ff","#5fbf6a","#c77dff"].forEach((v,M)=>s.add(_e(.13,.5-M%3*.06,.3,.02),v,[-.85+M*.155,2.74-M%3*.03,-2.4])),s.add(E.s,"#ffb13d",[.15,2.66,-2.38],[0,0,0],.17),s.add(E.c,"#ffffff",[2.7,.03,-2.1],[0,0,0],[.28,.06,.28]).add(E.c,"#ffffff",[2.7,.8,-2.1],[0,0,0],[.04,1.6,.04]),r.add(E.tap,"#ffeeb0",[2.7,1.75,-2.1],[0,0,0],[.38,.5,.38]);let u=i==="h3"?["#4b3aa8","#7f6af0","#5ef2d6"]:["#ff9326","#fff1cf","#ffb547"];if([1.45,1.25,.95].forEach((v,M)=>s.add(E.c,u[M],[.3,.03+M*.012,.55],[0,0,0],[v,.03,v])),h(0)&&[["#ff6b8a",0,0],["#ffd34d",.3,.25],["#5ec8ff",-.25,.35]].forEach(([v,M,S])=>{s.add(E.c,"#ffffff",[-2.9+.35+M*.5,1.9+S*.4,.9],[0,0,M*.3],[.008,1.4,.008]).add(E.s,v,[-2.55+M,2.9+S*.6,.9],[0,0,0],[.26,.31,.26])}),h(1)){s.add(E.b,"#ffffff",[-3.01,3.2,1.1],[0,0,0],[.02,.02,2.6]);for(let v=0;v<6;v++)s.add(E.k4,["#ff6b6b","#ffd34d","#4aa8ff","#5fbf6a"][v%4],[-2.99,3,0+v*.44],[Math.PI,0,0],[.02,.4,.2])}if(h(2)&&s.add(new di(.95,1.7,6,1,!0),(v,M,S)=>"#fff3da",[-2.1,.85,1.55],[0,.5,0]).add(new di(.97,1.72,6,1,!0,0,1.05),"#ff8f6b",[-2.1,.86,1.55],[0,.55,0]).add(E.c,"#b07a4f",[-2.1,1.8,1.55],[0,0,0],[.03,.5,.03]),h(3)&&s.add(_e(.95,.7,.06,.06),"#ffffff",[.2,3.35,-2.5]).add(E.t,"#ff6a2b",[.2,3.1,-2.2],[Math.PI/2,0,0],[.25,.25,.5]).add(E.s,"#ff8a3c",[1.35,.24,-1.7],[0,0,0],.24).add(E.t,"#3a2a2a",[1.35,.24,-1.7],[.4,.6,0],[.236,.236,.1]),h(4)&&s.add(_e(.6,.5,.6,.06),"#ffffff",[.5,.25,-2.1]).add(E.star,"#ffcf3d",[.5,.98,-2.1],[0,.2,0],.45),h(5)){s.add(E.tap,"#e07a4f",[1.95,.28,-2.15],[Math.PI,0,0],[.3,.55,.3]);for(let v=0;v<7;v++){let M=v*.9;s.add(E.s,v%2?"#3fa552":"#57bf63",[1.95+Math.sin(M)*.22,.95+v%3*.14,-2.15+Math.cos(M)*.18],[Math.cos(M)*.5,0,-Math.sin(M)*.6],[.1,.42,.05])}}let d=e.stairs,g=hn(d,"#ffffff",.35);for(let v=0;v<7;v++)s.add(_e(.62,.3+0,2.2,.05),v%2?d:g,[3.5+v*.6,-.18-v*.36,.9]).add(E.b,hn(d,"#000000",.2),[3.5+v*.6,-.6-v*.36,.9],[0,0,0],[.58,.7,2.1]);s.add(_e(3.2,.5,3.4,.1),d,[8.9,-2.95,.9]);for(let v of[-.25,2.05])for(let M=0;M<4;M++)s.add(E.c,g,[3.4+M*1.35,.35-M*.81,v],[0,0,0],[.05,1,.05]).add(E.sl,"#ffd34d",[3.4+M*1.35,.9-M*.81,v],[0,0,0],.1);let _=new Me(s.build(),xi);_.castShadow=_.receiveShadow=!0;let p=new Me(r.build(),yu),m=kp(e);return m.position.set(9.6,-2.75,.9),m.rotation.y=-.95,n.add(_,p,m),{scene:n,update:v=>{m.userData.spin.rotation.z=-v*1.1,m.userData.spin.scale.x=1+Math.sin(v*2)*.02},dispose(){_.geometry.dispose(),p.geometry.dispose()}}}function $p(i,t){if(i<3.2)return .02;let e=Math.min(Math.floor((i-3.2)/.6),7);return e>=7?-2.7:-.03-e*.36}var qp="10.12.2",pc={},Yp=i=>pc[i]??(pc[i]=new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=t,n.onerror=()=>{delete pc[i],n.remove(),e(new Error("script"))},document.head.append(n)})),Zp=(i,t)=>Promise.race([i,new Promise((e,n)=>setTimeout(()=>n(new Error("timeout")),t))]),Tu;async function TM(i,t){await Zp((async()=>{await Yp("../lib/firebase-app-compat.js?"+qp),await Yp("../lib/firebase-database-compat.js?"+qp)})(),12e3),Tu??(Tu=firebase.initializeApp(i,"memad"));let e=Tu.database(),n=r=>e.ref(t+"/"+r),s=()=>{};return{set:(r,a)=>n(r).set(a),update:(r,a)=>n(r).update(a),remove:r=>n(r).remove().catch(s),once:r=>n(r).once("value").then(a=>a.val()),child(r,a,o,l){let c=n(r),h=d=>a(d.key,d.val()),f=d=>o(d.key,d.val()),u=d=>l(d.key);return c.on("child_added",h),c.on("child_changed",f),c.on("child_removed",u),()=>{c.off("child_added",h),c.off("child_changed",f),c.off("child_removed",u)}},val(r,a){let o=n(r),l=c=>a(c.val());return o.on("value",l),()=>o.off("value",l)},disc:(r,a)=>{try{n(r).onDisconnect().set(a===void 0?null:a)}catch{}},undisc:r=>{try{n(r).onDisconnect().cancel()}catch{}},conn(r){let a=e.ref(".info/connected"),o=l=>r(!!l.val());return a.on("value",o),()=>a.off("value",o)}}}function AM(i){let t="memad-net",e=()=>{try{return JSON.parse(localStorage.getItem(t)||"{}")}catch{return{}}},n=new Set,s=(c,h)=>h.split("/").reduce((f,u)=>f&&f[u],c),r=c=>i+"/"+c,a=()=>{let c=e();n.forEach(h=>h(c))};addEventListener("storage",c=>{c.key===t&&a()});let o=(c,h)=>{let f=e(),u=r(c).split("/"),d=f,g=[];for(let p of u.slice(0,-1))g.push([d,p]),d=d[p]=d[p]&&typeof d[p]=="object"?d[p]:{};let _=u.at(-1);h==null?delete d[_]:d[_]=h;for(let[p,m]of g.reverse())Object.keys(p[m]).length||delete p[m];localStorage.setItem(t,JSON.stringify(f)),setTimeout(a)},l={};return addEventListener("pagehide",()=>{for(let c in l)o(c,l[c])}),{set:async(c,h)=>o(c,h),update:async(c,h)=>{for(let f in h)o(c+"/"+f,h[f])},remove:async c=>o(c,null),once:async c=>s(e(),r(c))??null,child(c,h,f,u){let d={},g=_=>{let p=s(_,r(c))||{};for(let m in d)m in p||u(m);for(let m in p){let v=JSON.stringify(p[m]);m in d?d[m]!==v&&f(m,p[m]):h(m,p[m])}d=Object.fromEntries(Object.entries(p).map(([m,v])=>[m,JSON.stringify(v)]))};return n.add(g),g(e()),()=>n.delete(g)},val(c,h){let f,u=d=>{let g=s(d,r(c))??null,_=JSON.stringify(g);_!==f&&(f=_,h(g))};return n.add(u),u(e()),()=>n.delete(u)},disc(c,h){l[c]=h===void 0?null:h},undisc(c){delete l[c]},conn(c){c(!0)}}}async function Jp(i,t,e){let n="worlds/"+t,s=e?AM(n):await TM(i,n);return await Zp(s.once("players"),9e3),s}var ka=i=>/permission[_ ]denied/i.test(i&&i.code+" "+i.message||"");var ii={0:["👋","היי!",[0,1,2]],1:["😊","מה שלומך?",[27,28,13]],2:["🤝","שנהיה חברים?",[20,26,23]],3:["🎉","איזה כיף שבאת!",[24,26]],4:["🏠","אני בדרך הביתה, ביי!",[5]],5:["🌟","ביי, נתראה!",[5]],10:["🎨","מה הצבע האהוב עליך?",[40,41,42,43,44,45]],11:["🐾","יש לך חיה בבית?",[50,51,52,53,21]],12:["😋","מה הכי טעים?",[60,61,62,63,64]],13:["🎒","איך היה היום?",[29,28,65]],14:["🎮","משחקים משהו?",[20,23,37]],15:["📚","יש שיעורי בית?",[20,21,22]],16:["⚽","מה עושים בהפסקה?",[66,67,68]],17:["🚀","איזה כוח־על הכי שווה?",[70,71,72,73]],20:["👍","כן!",[31,26]],21:["🙅","לא",[26,27]],22:["🤷","אין לי מושג",[30]],23:["⏳","עוד מעט",[26]],24:["🙏","תודה!",[26]],25:["💙","סליחה",[27,26]],26:["💛","בכיף!",[24]],27:["😄","הכול טוב!",[31]],28:["😐","ככה ככה",[74,14]],29:["🥳","היה כיף!",[31]],30:["😂","חחחח",[30]],31:["🤩","וואו!",[24]],32:["😎","איזה עיצוב מגניב!",[24,32]],33:["🥰","איזו חיה חמודה!",[24,33]],34:["🏆","כל הכבוד!",[24]],35:["🏃","בואו אחריי!",[20,23]],36:["🤸","בואו לקפוץ בטרמפולינה!",[20,23]],37:["✋","בואו ל״מ־3 יוצא 1״!",[20,23]],38:["🖐️","בואו ל״מ־4 יוצא 1״!",[20,23]],40:["❤️","אדום",[31]],41:["💙","כחול",[31]],42:["💜","סגול",[31]],43:["💚","ירוק",[31]],44:["🩷","ורוד",[31]],45:["🧡","כתום",[31]],50:["🐶","יש לי כלב",[33,31]],51:["🐱","יש לי חתול",[33,31]],52:["🐹","יש לי חיה קטנה",[33,31]],53:["💭","אין לי, אבל בא לי",[31]],60:["🍕","פיצה",[75]],61:["🍦","גלידה",[75]],62:["🍝","פסטה",[75]],63:["🍉","אבטיח",[75]],64:["🍫","שוקולד",[75]],65:["🥱","קצת משעמם",[14]],66:["⚽","כדור",[75]],67:["🏃","תופסת",[75]],68:["💬","סתם מדברים",[75]],70:["🦅","לעוף",[31,75]],71:["👻","להיות שקוף",[31,75]],72:["⏰","לעצור את הזמן",[31,75]],73:["🐾","לדבר עם חיות",[31,75]],74:["🤗","שולחים לך חיבוק",[24]],75:["✨","גם אצלי!",[31]],80:["✌️","בואו לאבן נייר ומספריים!",[26,20,23]],81:["🔢","בואו לחשבון זריז!",[26,20,23]],82:["🔲","בואו לנקודות וריבועים!",[26,20,23]],83:["🔵","בואו לארבע בשורה!",[26,20,23]],84:["💪","בואו למשיכת חבל!",[26,20,23]],85:["🔍","בואו למצוא את השונה!",[26,20,23]],86:["🎲","בואו לסולמות ומגלשות!",[26,20,23]],87:["🙈","בואו למחבואים!",[26,20,23]],88:["🃏","בואו לזיכרון!",[26,20,23]]},Au={80:"rps",81:"math",82:"dots",83:"four",84:"tug",85:"find",86:"ladder",87:"hide",88:"mem"},jp={h3:[["שלום",[0,1,3,2,5,4]],["בואו",[35,36,80,81,82,83,84,85,37,38]],["שאלות",[14,10,11,12,13,15,16,17]],["תשובות",[20,21,23,22,24,26,25,27,28]],["כיף",[30,31,32,33,34,74]]],hadar:[["שלום",[0,1,2,5]],["בואו",[35,36,80,86,87,85,83,88,37,38]],["שאלות",[14,10,11,12]],["תשובות",[20,21,24,26]],["כיף",[30,31,33,74]]]},Qp={h3:{name:"ממד ה׳3",who:"של כיתה ה׳3",bots:["נובה","פיקסל","קוסמו","זיגי","טופי","ברק"]},hadar:{name:"ממד גן הדר",who:"של גן הדר",voice:!0,bots:["קלמנטינה","לימונצ׳יק","פומלה","תפוזי","אשכול","ליים"]}},EM=["זונה","שרמוט","כוס","זין","חרא","מניאק","מטומט","מפגר","בןזונה","טיז","fuck","shit","bitch","sex","סקס","תחת","הומו","נאצי","היטלר"];function mc(i){i=String(i||"").replace(/[^\u0590-\u05ffA-Za-z׳״'\- ]/g,"").replace(/\s+/g," ").replace(/^[\s-]+|-+\s*$/g,"").trim().slice(0,12);let t=i.toLowerCase().replace(/[^a-zא-ת]/g,"");return EM.some(e=>t===e||e.length>3&&t.includes(e))?"":i}var RM=["זונה","זונות","שרמוט","כוסאמק","כוסעמק","כוסאמא","זיון","זיונ","חרא","מניאק","מטומט","מפגר","אידיוט","דביל","טמבל","סתומ","מכוער","בןזונה","מזדיין","מזדין","שמנה","נאצי","היטלר","התאבד","תתאבד","להתאבד","פורנו","סקס","קקי","fuck","shit","bitch","porn","sex","idiot","stupid"],CM=["זין","הומו","תמות","תמותי","תמותו","טיז","מת","ass","kys"],IM=["כוס אמק","כוס אמא","בן זונה","בת זונה","שונא אותך","שונאת אותך","שונאים אותך","לך תמות","לכי תמותי","סתום ת","סתמי ת","תסתום","תסתמי"],PM={ך:"כ",ם:"מ",ן:"נ",ף:"פ",ץ:"צ"},gc=i=>i.toLowerCase().replace(/[\u0591-\u05c7]/g,"").replace(/[ךםןףץ]/g,t=>PM[t]).replace(/(.)\1{2,}/g,"$1"),LM=RM.map(gc),DM=new Set(CM.filter(i=>i!=="מת").map(gc)),NM=IM.map(gc);function Eu(i){let t=String(i||"").replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);if(!t)return{t:"",why:"empty"};if(/\d(?:[\s\-.\/()]*\d){4,}/.test(t)||/@|https?:|www\.|\.(com|co|net|org|il|me)\b/i.test(t))return{t:"",why:"info"};let e=gc(t),n=e.replace(/[^a-z\u05d0-\u05ea ]/g,""),s=n.split(" ").filter(Boolean),r=s.filter(o=>o.length===1).join(""),a=o=>{for(let l=0;l<3&&l<o.length-1;l++){let c=o.slice(l);if(LM.some(h=>c.startsWith(h))||DM.has(c))return!0;if(!"והבלשכמ".includes(o[l]))break}return!1};return s.some(a)||NM.some(o=>(" "+n).includes(" "+o))||r.length>2&&a(r)?{t:"",why:"bad"}:{t,why:""}}function Ru(i){let t=e=>e.some(n=>i.includes(n));return t(["אבן","נייר","מספרי"])?80:t(["חשבון"])?81:t(["ריבוע","נקודות"])?82:t(["ארבע בשורה","4 בשורה"])?83:t(["חבל"])?84:t(["שונה"])?85:t(["סולמות","מגלש"])?86:t(["מחבוא"])?87:t(["זיכרון","זכרון"])?88:t(["טרמפולינ","לקפוץ"])?36:t(["יוצא"])&&t(["4","ארבע"])?38:t(["יוצא"])?37:t(["בוא","תבוא","לבוא","אחרי","אליי","אלי","איתי"])?35:t(["לשחק","משחק"])?14:null}var _c=["✊","✋","✌️"],Kp=["אבן","נייר","מספריים"];function Fs(i,t,e,n=1900){let s=0;for(;e(s).every(a=>i.mv(s)[a]!=null)&&(s++,!(s>90)););t.seen??(t.seen=0);let r=s>t.seen;return r&&!t.tm&&(t.tm=setTimeout(()=>{t.tm=null,t.seen++,i.draw()},n)),{r:t.seen,rev:r}}var Pr=()=>[0,1],Cu=(i,t)=>{let e=[22,37,52,67],n=[38,44,40,30],s=t?"#9a6bff":"#ffc78f",r=t?"#c9adff":"#ffe3c4",a=t?"#6d3fd6":"#e59a58",o=l=>l<Math.min(i,4);return`<svg viewBox="2 0 106 100" class="fg" aria-hidden="true"><g stroke="${a}" stroke-width="3" stroke-linejoin="round">${i>4?`<rect x="76" y="46" width="14" height="32" rx="7" fill="${s}" transform="rotate(38 83 74)"/>`:""}${e.map((l,c)=>o(c)?`<rect x="${l-7}" y="${52-n[c]}" width="14" height="${n[c]+12}" rx="7" fill="${s}"/>`:`<rect x="${l-7}" y="44" width="14" height="16" rx="7" fill="${s}"/>`).join("")}<rect x="14" y="50" width="62" height="44" rx="18" fill="${s}"/></g>${t?e.map((l,c)=>`<rect x="${l-4}" y="${56-n[c]}" width="8" height="9" rx="4" fill="${r}"/>`).join(""):`<path d="M26 66q18 10 38-2M30 80q14 5 24-2" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/>`}</svg>`},Lr=(i,t,e,n=3)=>{let s=[0,0],r=null;for(let a=0;a<t&&r===null;a++){let o=e(i.mv(a),a);o>=0&&(s[o]++,s[o]>=n&&(r=o))}return{s,end:r}},Bi=(i,t,e)=>`<div class="vs"><div class="hand me">${t}</div><div class="hand ot">${e}</div></div>`,Dr=(i,t)=>{let e=0;for(;i.mv(e)[t]!=null;)e++;if(e>0){for(let n=0;n<i.n;n++)if(i.mv(e-1)[n]==null&&!i.left[n])return null}return e},Iu=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],UM=["🍊","🚀","🐶","🌈","🍕","⚽","🦄","🎸","🍉","⭐"],tm=i=>{let t=Ui(i),e=s=>{for(let r=s.length-1;r>0;r--){let a=Math.floor(t()*(r+1));[s[r],s[a]]=[s[a],s[r]]}return s},n=e(UM.slice()).slice(0,6);return e([...n,...n])},yi=i=>{let t=[];for(let e=0;e<200;e++){let n=i.mv(e),s=Object.keys(n);if(!s.length)break;t.push([+s[0],n[s[0]]])}return t};function Pu(i){for(let t=0;t<6;t++)for(let e=0;e<7;e++){let n=i[t*7+e];if(n!=null)for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=[];for(let o=0;o<4;o++){let l=e+s*o,c=t+r*o;if(l<0||l>6||c<0||c>5||i[c*7+l]!==n)break;a.push(c*7+l)}if(a.length===4)return{p:n,q:a}}}return null}var vn={rps:{name:"אבן נייר ומספריים",icon:"✌️",how:"בוחרים יחד. ראשון ל־3 מנצח.",view(i,t){let{r:e,rev:n}=Fs(i,t,Pr),s=1-i.me,r=c=>c[0]===c[1]?-1:(c[0]-c[1]+3)%3===1?0:1,{s:a,end:o}=Lr(i,e+(n?1:0),r);if(n){let c=i.mv(e),h=r(c);return{score:a,html:Bi(i,_c[c[i.me]],_c[c[s]]),msg:h<0?"תיקו, עוד פעם!":h===i.me?`${Kp[c[i.me]]} מנצח! נקודה לך`:`נקודה ל${i.names[s]}`,pop:h===i.me}}if(o!==null)return{score:a,over:o,html:""};let l=i.mv(e)[i.me];return{score:a,key:e,msg:l==null?"מה בוחרים?":`מחכים ל${i.names[s]}…`,html:l==null?`<div class="row3">${_c.map((c,h)=>`<button class="tok" data-v="${h}"><b>${c}</b><span>${Kp[h]}</span></button>`).join("")}</div>`:Bi(i,_c[l],'<i class="dots"></i>')}},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,Math.random()*3|0]}},ttt:{name:"איקס עיגול",icon:"❌",how:"שלושה ברצף מנצחים.",view(i){let t=Array(9).fill(null),e=yi(i);e.forEach(([a,o])=>t[o]??(t[o]=a));let n=(i.g+e.length)%2,s=Iu.find(a=>t[a[0]]!=null&&a.every(o=>t[o]===t[a[0]])),r=t.every(a=>a!=null);return{key:e.length,turn:s||r?null:n,over:s?t[s[0]]:r?-1:void 0,msg:n===i.me?"התור שלך":`התור של ${i.names[n]}`,html:`<div class="ttt">${t.map((a,o)=>`<button ${a==null&&n===i.me&&!s?`data-v="${o}"`:"disabled"} class="${s&&s.includes(o)?"win":""}">${a==null?"":a===0?'<i class="x"></i>':'<i class="o"></i>'}</button>`).join("")}</div>`}},bot(i,t){let e=yi(i),n=Array(9).fill(null);if(e.forEach(([r,a])=>n[a]=r),(i.g+e.length)%2!==t)return null;let s=n.map((r,a)=>r==null?a:-1).filter(r=>r>=0);if(!s.length||Iu.some(r=>n[r[0]]!=null&&r.every(a=>n[a]===n[r[0]])))return null;for(let r of[t,1-t])if(Math.random()<.75)for(let a of s){n[a]=r;let o=Iu.some(l=>l.every(c=>n[c]===r));if(n[a]=null,o)return[e.length,a]}return[e.length,s[Math.random()*s.length|0]]}},mem:{name:"זיכרון",icon:"🃏",how:"מצאתם זוג? עוד תור!",view(i,t){let e=tm(i.seed),n=yi(i),s=Array(12).fill(null),r=i.g%2,a=[],o=[0,0],l=null;for(let[,h]of n)a.push(h),l=null,a.length===2&&(e[a[0]]===e[a[1]]&&a[0]!==a[1]?(s[a[0]]=s[a[1]]=r,o[r]++):(l=a,r=1-r),a=[]);l&&t.hid!==n.length?(t.w!==n.length&&(t.w=n.length,setTimeout(()=>{t.hid=n.length,i.draw()},1300)),a=l):l=null;let c=o[0]+o[1]===6;return{score:o,key:n.length,turn:c?null:r,over:c?o[0]===o[1]?-1:o[0]>o[1]?0:1:void 0,msg:r===i.me?"התור שלך, הופכים שני קלפים":`התור של ${i.names[r]}`,html:`<div class="mem">${e.map((h,f)=>{let u=s[f]!=null||a.includes(f);return`<button class="${u?"up":""} ${s[f]!=null?"got"+(s[f]===i.me?" mine":""):""}" ${!u&&!l&&r===i.me?`data-v="${f}"`:"disabled"}><span>${u?h:""}</span></button>`}).join("")}</div>`}},bot(i,t,e){let n=tm(i.seed),s=yi(i),r=new Set,a=i.g%2,o=[];for(let[,c]of s)o.push(c),o.length===2&&(n[o[0]]===n[o[1]]?(r.add(o[0]),r.add(o[1])):a=1-a,o=[]);if(a!==t||r.size===12)return null;let l=n.map((c,h)=>h).filter(c=>!r.has(c)&&!o.includes(c));if(o.length&&Math.random()<.35){let c=l.find(h=>n[h]===n[o[0]]);if(c!=null)return[s.length,c]}return[s.length,l[Math.random()*l.length|0]]}},fast:{name:"מי יותר זריז",icon:"⚡",how:"לוחצים ברגע שהכוכב מופיע.",view(i,t){let{r:e,rev:n}=Fs(i,t,Pr,2100),s=1-i.me,r=h=>h[0]===h[1]?-1:h[0]<h[1]?0:1,{s:a,end:o}=Lr(i,e+(n?1:0),r),l=h=>h>=5e3?"🙈":(h/1e3).toFixed(2);if(n){let h=i.mv(e),f=r(h);return{score:a,html:Bi(i,`<em>${l(h[i.me])}</em>`,`<em>${l(h[s])}</em>`),msg:f<0?"תיקו!":f===i.me?"הכי זריז! נקודה לך":`נקודה ל${i.names[s]}`,pop:f===i.me}}if(o!==null)return{score:a,over:o,html:""};let c=i.mv(e)[i.me];if(c!=null)return{score:a,msg:c>=5e3?"מוקדם מדי! ננסה בסיבוב הבא":`מחכים ל${i.names[s]}…`,html:Bi(i,`<em>${l(c)}</em>`,'<i class="dots"></i>')};if(t.r!==e){t.r=e,t.on=0,clearTimeout(t.a),clearTimeout(t.z);let h=1600+Ui(i.seed+e*77)()*3200;t.a=setTimeout(()=>{t.on=performance.now(),i.draw(),t.z=setTimeout(()=>{i.mv(e)[i.me]==null&&i.send(e,4999)},4e3)},h)}return{score:a,msg:t.on?"עכשיו!":"מחכים לכוכב…",html:`<button class="fast ${t.on?"on":""}" data-fast>${t.on?"⭐":"✋"}</button>`,fast:()=>i.send(e,t.on?Math.min(Math.round(performance.now()-t.on),4998):5e3)}},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,380+Math.random()*520|0,3200]}},four:{name:"ארבע בשורה",icon:"🔵",how:"ארבעה ברצף מנצחים.",view(i){let t=Array(42).fill(null),e=yi(i),n=null;for(let[o,l]of e)for(let c=5;c>=0;c--)if(t[c*7+l]==null){t[c*7+l]=o,n=c*7+l;break}let s=(i.g+e.length)%2,r=Pu(t),a=e.length>=42;return{key:e.length,turn:r||a?null:s,over:r?r.p:a?-1:void 0,msg:s===i.me?"התור שלך, בוחרים טור":`התור של ${i.names[s]}`,html:`<div class="c4">${t.map((o,l)=>`<button ${!r&&s===i.me&&t[l%7]==null?`data-v="${l%7}"`:"disabled"} class="${o==null?"":o===0?"a":"b"} ${l===n?"new":""} ${r&&r.q.includes(l)?"win":""}"></button>`).join("")}</div>`}},bot(i,t){let e=yi(i);if((i.g+e.length)%2!==t||e.length>=42)return null;let n=Array(42).fill(null),s=(a,o)=>{for(let l=5;l>=0;l--)if(n[l*7+a]==null)return n[l*7+a]=o,l*7+a;return-1};if(e.forEach(([a,o])=>s(o,a)),Pu(n))return null;let r=[0,1,2,3,4,5,6].filter(a=>n[a]==null);for(let a of[t,1-t])for(let o of r){let l=s(o,a),c=Pu(n);if(n[l]=null,c&&Math.random()<.85)return[e.length,o]}return r.sort((a,o)=>Math.abs(a-3)-Math.abs(o-3)+(Math.random()-.5)*4),[e.length,r[0]]}},pair:{name:"זוג או פרט",icon:"🖐️",how:"מראים אצבעות וסופרים יחד.",view(i,t){let{r:e,rev:n}=Fs(i,t,Pr,2600),s=1-i.me,r=i.g%2,a=d=>(d[0]+d[1])%2===0?r:1-r,{s:o,end:l}=Lr(i,e+(n?1:0),a),c=[0,1,2,3,4,5].map(d=>Cu(d)),h=i.me===r?"זוג":"פרט",f=d=>`${c[d]}<u>${d}</u>`;if(n){let d=i.mv(e),g=a(d),_=d[0]+d[1];return{score:o,html:Bi(i,f(d[i.me]),f(d[s])),msg:`${d[i.me]} ועוד ${d[s]} הם ${_}, ${_%2?"פרט":"זוג"}! ${g===i.me?"נקודה לך":`נקודה ל${i.names[s]}`}`,pop:g===i.me}}if(l!==null)return{score:o,over:l,html:""};let u=i.mv(e)[i.me];return{score:o,key:e,msg:u==null?`יש לך ${h}. כמה אצבעות?`:`מחכים ל${i.names[s]}…`,html:u==null?`<div class="row5">${[1,2,3,4,5].map(d=>`<button class="tok" data-v="${d}"><b>${c[d]}</b><span>${d}</span></button>`).join("")}</div>`:Bi(i,f(u),'<i class="dots"></i>')}},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,1+Math.random()*5|0]}},odd:{name:"יוצא 1",icon:"✋",group:1,how:"כף או גב? מי שלבד – יוצא.",calc(i,t){let e=[...Array(i.n).keys()],n=[];for(let s=0;s<t;s++){let r=i.mv(s),a=e.filter(h=>r[h]!=null||!i.left[h]),o=a.filter(h=>r[h]===0),l=a.filter(h=>r[h]===1),c=null;if(e=a,e.length>2&&(o.length===1?c=o[0]:l.length===1&&(c=l[0])),c!=null&&(e=e.filter(h=>h!==c)),n.push({out:c,pl:a,m:r}),e.length<=2)break}return{al:e,log:n}},view(i,t){let e=f=>{let{al:u}=this.calc(i,f);return u.length<=2?[-1]:u.filter(d=>i.mv(f)[d]!=null||!i.left[d])},{r:n,rev:s}=Fs(i,t,e,2500),r=[Cu(5),Cu(5,1)],a=["כף","גב"],o=this.calc(i,n),l=(f,u,d)=>`<div class="crew">${f.map(g=>`<div class="${g===d?"out":""} ${g===i.me?"self":""}"><img src="${i.faces[g]}" alt=""><b>${u&&u[g]!=null?r[u[g]]:u?"":'<i class="dots"></i>'}</b><span>${i.names[g]}</span></div>`).join("")}</div>`;if(s){let f=this.calc(i,n+1).log.at(-1);return{html:l(f.pl,f.m,f.out),msg:f.out==null?"אף אחד לא לבד, עוד פעם!":f.out===i.me?`מ־${f.pl.length} יצא 1, וזה הפעם התור שלך לצאת`:`מ־${f.pl.length} יוצא 1: ${i.names[f.out]} בחוץ!`}}if(o.al.length<=2)return{over:o.al,html:l(o.al,{})};let c=i.mv(n)[i.me],h=o.al.includes(i.me);return{key:n,msg:h?c==null?`מ־${o.al.length} יוצא 1! כף או גב?`:"מחכים לכולם…":`עכשיו מ־${o.al.length} יוצא 1. מי ייצא?`,html:h&&c==null?`<div class="row2">${r.map((f,u)=>`<button class="tok" data-v="${u}"><b>${f}</b><span>${a[u]}</span></button>`).join("")}</div>`:l(o.al,null)}},bot(i,t){let e=0;for(;i.mv(e)[t]!=null;)e++;let{al:n}=this.calc(i,e);return n.length<=2||!n.includes(t)||e>0&&this.calc(i,e-1).al.some(r=>i.mv(e-1)[r]==null&&!i.left[r])?null:[e,Math.random()*2|0,e?3200:900]}}},em=[["🐶","🐻"],["🍎","🍅"],["⭐","🌟"],["🍊","🍑"],["🚗","🚕"],["🐱","🦊"],["🌷","🌹"],["😀","😁"],["🐸","🐢"],["🎈","🍓"],["🐰","🐭"],["🌝","🌞"]],Lu=i=>i>=1e4?"✗":(i/1e3).toFixed(1),nm=i=>i[0]>=1e4&&i[1]>=1e4||i[0]===i[1]?-1:i[0]<i[1]?0:1;function im(i,t,e,n,s){let{r,rev:a}=Fs(i,t,Pr,2600),o=1-i.me,{s:l,end:c}=Lr(i,r+(a?1:0),nm,e);if(!a&&c!==null)return{score:l,over:c,html:""};let h=n(r);if(a){let u=i.mv(r),d=nm(u);return{score:l,html:Bi(i,`<em>${Lu(u[i.me])}</em>`,`<em>${Lu(u[o])}</em>`),msg:`${h.sol} ${d<0?"אין נקודה הפעם":d===i.me?"נקודה לך!":`נקודה ל${i.names[o]}`}`,pop:d===i.me}}let f=i.mv(r)[i.me];return f!=null?{score:l,msg:f>=1e4?`לא בדיוק. ${h.sol}`:`נכון! מחכים ל${i.names[o]}…`,html:Bi(i,`<em>${Lu(f)}</em>`,'<i class="dots"></i>')}:(t.q!==r&&(t.q=r,t.t=performance.now(),clearTimeout(t.z),t.z=setTimeout(()=>{i.mv(r)[i.me]==null&&i.send(r,10099)},25e3)),{score:l,key:r,msg:h.msg,html:h.html,val:u=>u===h.ok?Math.min(Math.round(performance.now()-t.t),9999):1e4+u})}var FM=(i,t)=>{let e=Ui(i.seed+t*313+7),n=(u,d)=>u+Math.floor(e()*(d-u+1)),s,r,a,o,l="";if(i.kid)o=n(2,7),l=`<div class="cnte">${["🍊","🍋","🐥","🌸","🍓"][n(0,4)].repeat(o)}</div>`,a="כמה יש פה?";else{let u=n(0,2);u===0?(s=n(3,9),r=n(3,9),o=s*r,a=`${s} × ${r}`):u===1?(s=n(12,58),r=n(7,39),o=s+r,a=`${s} + ${r}`):(s=n(31,90),r=n(6,29),o=s-r,a=`${s} − ${r}`)}let c=new Set([o]),h=0;for(;c.size<(i.kid?3:4)&&h++<60;){let u=o+(i.kid?n(-2,2):[1,-1,2,-2,10,-10,3][n(0,6)]);u>0&&c.add(u)}let f=[...c].map(u=>[e(),u]).sort((u,d)=>u[0]-d[0]).map(u=>u[1]);return{ok:o,msg:i.kid?a:`<bdi dir="ltr">${a}</bdi>`,sol:i.kid?`יש ${o}.`:`<bdi dir="ltr">${a} = ${o}</bdi>.`,html:l+`<div class="${i.kid?"row3":"row4"}">${f.map(u=>`<button class="tok num" data-v="${u}"><b>${u}</b></button>`).join("")}</div>`}},OM=(i,t)=>{let e=Ui(i.seed+t*101+3),n=i.kid?9:20,s=em[Math.floor(e()*em.length)],r=e()<.5,a=Math.floor(e()*n);return{ok:a,msg:"איפה זה ששונה מכולם?",sol:`השונה היה ${s[r?1:0]}.`,html:`<div class="fnd ${i.kid?"k":""}">${Array.from({length:n},(o,l)=>`<button data-v="${l}">${s[l===a===r?1:0]}</button>`).join("")}</div>`}},sm=(i,t,e)=>(n,s)=>{let r=Dr(n,s);return r==null?null:[r,Math.random()<e?10001:Math.round(i+Math.random()*(t-i)),n.kid?3200:2600]},xc={3:8,6:13,11:16},vc={10:4,15:9,18:12},as=20,rm=i=>{let t=[0,0],e=yi(i),n=null;for(let s=0;s<e.length;s++){let r=e[s][0],a=1+Math.floor(Ui(i.seed+s*977+5)()*6),o=Math.min(as,t[r]+a),l=xc[o]||vc[o]||o;if(t[r]=l,n={s:r,d:a,a:o,b:l},l>=as)break}return{p:t,n:e.length,last:n,t:(i.g+e.length)%2}},Nu=Array.from({length:9},(i,t)=>{let e=t/3|0,n=t%3;return[e*3+n,(e+1)*3+n,12+e*4+n,12+e*4+n+1]}),am=i=>{let t={},e=Array(9).fill(null),n=[0,0],s=i.g%2,r=-1;for(let[,a]of yi(i)){if(t[a]!=null)continue;t[a]=s,r=a;let o=0;Nu.forEach((l,c)=>{e[c]==null&&l.every(h=>t[h]!=null)&&(e[c]=s,n[s]++,o=1)}),o||(s=1-s)}return{L:t,own:e,s:n,t:s,last:r,n:Object.keys(t).length}},Du=["🌳","⛺","📦","🪨"];Object.assign(vn,{math:{name:"חשבון זריז",icon:"🔢",how:"מי שעונה נכון ומהר מקבל נקודה.",view:(i,t)=>im(i,t,4,e=>FM(i,e)),bot:sm(2600,7500,.18)},find:{name:"מצאו את השונה",icon:"🔍",how:"לוחצים על מה ששונה מכולם.",view:(i,t)=>im(i,t,3,e=>OM(i,e)),bot:sm(1900,5200,.1)},ladder:{name:"סולמות ומגלשות",icon:"🎲",how:"זורקים קובייה. מי מגיע ראשון לסוף?",view(i){let{p:t,n:e,last:n,t:s}=rm(i),r=t[0]>=as?0:t[1]>=as?1:null,a=[];for(let c=3;c>=0;c--)for(let h=0;h<5;h++)a.push(c*5+(c%2?4-h:h)+1);let o=["","⚀","⚁","⚂","⚃","⚄","⚅"],l=n?`${n.s===i.me?"יצא לך":`ל${i.names[n.s]} יצא`} ${n.d}${n.b>n.a?", ועולים בסולם!":n.b<n.a?", אופס, מגלשה!":""}`:"";return{key:e,turn:r==null?s:null,over:r??void 0,msg:l||(s===i.me?"התור שלך לזרוק":`התור של ${i.names[s]}`),html:`<div class="ldr" dir="ltr">${a.map(c=>`<div class="${xc[c]?"up":vc[c]?"dn":""} ${c===as?"end":""}"><small>${c===as?"🏁":c}</small>${xc[c]?`<s>🪜${xc[c]}</s>`:vc[c]?`<s>🛝${vc[c]}</s>`:""}<span>${[0,1].filter(h=>t[h]===c).map(h=>`<img src="${i.faces[h]}" alt="">`).join("")}</span></div>`).join("")}</div>${r==null?`<button class="btn dice ${s===i.me?"hot":"pale"}" ${s===i.me?'data-v="1"':"disabled"}><b>${n?o[n.d]:"🎲"}</b> ${s===i.me?"לזרוק!":`התור של ${i.names[s]}`}</button>`:""}`}},bot(i,t){let{p:e,n,t:s}=rm(i);return s!==t||e[0]>=as||e[1]>=as?null:[n,1,900]}},dots:{name:"נקודות וריבועים",icon:"🔲",how:"מי שסוגר ריבוע מקבל אותו, ועוד תור.",view(i){let{L:t,own:e,s:n,t:s,last:r,n:a}=am(i),o=a>=24,l=f=>f===0?"var(--hot)":"var(--mint)",c=f=>24+f*84,h=Array.from({length:24},(f,u)=>{let d=u<12,g=d?u/3|0:(u-12)/4|0,_=d?u%3:(u-12)%4,p=c(_),m=c(g),v=d?[p,m,p+84,m]:[p,m,p,m+84],M=t[u]!=null,S=!M&&s===i.me&&!o;return`<line x1="${v[0]}" y1="${v[1]}" x2="${v[2]}" y2="${v[3]}" stroke="${M?l(t[u]):"var(--line)"}" stroke-width="${M?11:7}" stroke-linecap="round" ${u===r?'class="nw"':""}/>${S?`<rect data-v="${u}" role="button" aria-label="קו ${u+1}" x="${d?p+14:p-21}" y="${d?m-21:m+14}" width="${d?56:42}" height="${d?42:56}" fill="transparent"/>`:""}`}).join("");return{score:n,key:yi(i).length,turn:o?null:s,over:o?n[0]>n[1]?0:1:void 0,msg:s===i.me?"התור שלך, מציירים קו":`התור של ${i.names[s]}`,html:`<svg class="dts" viewBox="0 0 300 300">${e.map((f,u)=>f==null?"":`<rect x="${c(u%3)+6}" y="${c(u/3|0)+6}" width="72" height="72" rx="12" fill="${l(f)}" opacity=".3"/><image href="${i.faces[f]}" x="${c(u%3)+14}" y="${c(u/3|0)+14}" width="56" height="56"/>`).join("")}${h}${Array.from({length:16},(f,u)=>`<circle cx="${c(u%4)}" cy="${c(u/4|0)}" r="9" fill="var(--ink)"/>`).join("")}</svg>`}},bot(i,t){let{L:e,own:n,t:s,n:r}=am(i);if(s!==t||r>=24)return null;let a=Array.from({length:24},(f,u)=>u).filter(f=>e[f]==null),o=f=>f.filter(u=>e[u]!=null).length,l=a.find(f=>Nu.some(u=>u.includes(f)&&o(u)===3)),c=a.filter(f=>!Nu.some(u=>u.includes(f)&&o(u)===2)),h=l!=null&&Math.random()<.85?[l]:c.length?c:a;return[yi(i).length,h[Math.random()*h.length|0]]}},hide:{name:"מחבואים",icon:"🙈",how:"אחד מתחבא ואחד מחפש. אחר כך מתחלפים.",view(i,t){let{r:e,rev:n}=Fs(i,t,Pr,2700),s=1-i.me,r=u=>(u+i.g)%2,a=i.kid?3:4,o=(u,d)=>u[0]===u[1]?1-r(d):-1,{s:l,end:c}=Lr(i,e+(n?1:0),o,2),h=r(e)===i.me;if(n){let u=i.mv(e),d=u[r(e)],g=u[1-r(e)],_=d===g;return{score:l,pop:_&&!h,msg:_?h?`מצאו אותך! נקודה ל${i.names[s]}`:"מצאת! נקודה לך":h?"לא מצאו אותך!":`לא שם! ${i.names[s]} מאחורי ${Du[d]}`,html:`<div class="row${a}">${Du.slice(0,a).map((p,m)=>`<div class="tok spot ${m===d?"hit":""}"><b>${m===d?`<img src="${i.faces[r(e)]}" alt="">`:p}</b><span>${m===g?"🔦":"&nbsp;"}</span></div>`).join("")}</div>`}}if(c!==null)return{score:l,over:c,html:""};let f=i.mv(e)[i.me];return{score:l,key:e,msg:f!=null?h?"שקט… מחפשים אותך":`מחכים ל${i.names[s]}…`:h?"איפה להתחבא?":`איפה ${i.names[s]}? מחפשים!`,html:`<div class="row${a}">${Du.slice(0,a).map((u,d)=>`<button class="tok spot ${f===d?"sel":""}" ${f==null?`data-v="${d}"`:"disabled"}><b>${u}</b></button>`).join("")}</div>`}},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,Math.random()*(i.kid?3:4)|0,e?3200:1200]}},tug:{name:"משיכת חבל",icon:"💪",how:"לוחצים הכי מהר שאפשר, 5 שניות.",view(i,t){let{r:e,rev:n}=Fs(i,t,Pr,2800),s=1-i.me,r=h=>h[0]===h[1]?-1:h[0]>h[1]?0:1,{s:a,end:o}=Lr(i,e+(n?1:0),r,2),l=h=>`<div class="rope" dir="ltr"><img src="${i.faces[s]}" alt=""><div><i style="left:${50+Math.max(-42,Math.min(42,h*4))}%">🚩</i></div><img src="${i.faces[i.me]}" alt=""></div>`;if(n){let h=i.mv(e),f=r(h);return{score:a,pop:f===i.me,html:l(h[i.me]-h[s])+Bi(i,`<em>${h[i.me]}</em>`,`<em>${h[s]}</em>`),msg:f<0?"תיקו! איזה כוח":f===i.me?"החבל אצלך! נקודה":`החבל אצל ${i.names[s]}`}}if(o!==null)return{score:a,over:o,html:""};let c=i.mv(e)[i.me];return c!=null?{score:a,msg:`${c} משיכות! מחכים ל${i.names[s]}…`,html:l(0)}:(t.k!==e&&(t.k=e,t.c=0,t.go=0),{score:a,msg:"לוחצים מהר על הכפתור!",html:l(0)+'<button class="fast tug">💪</button>',bind(h){let f=h.querySelector(".tug"),u=h.querySelector(".msg");t.go&&(f.textContent=t.c),f.onpointerdown=d=>{d.preventDefault(),!(i.mv(e)[i.me]!=null||t.end===e)&&(t.go||(t.go=performance.now(),t.z=setTimeout(()=>{t.end=e,i.send(e,t.c)},5e3)),t.c++,f.textContent=t.c,f.style.transform=`scale(${.94+t.c%2*.05})`,u&&(u.textContent="מושכים!"))}}})},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,(i.kid?14:22)+Math.random()*16|0,5200]}}});var om={h3:["rps","math","dots","four","tug","find","ttt","hide","pair","fast","mem","ladder"],hadar:["rps","ladder","hide","find","four","mem","math","tug","ttt","fast","pair"]},lm={h3:["rps","math","dots","four","tug","find"],hadar:["rps","ladder","hide","find","four","mem"]};var BM=window.MEMAD_FB||{apiKey:"AIzaSyD7sKuUAYOaeJZ2M5Ks--g-6fIpmHuo49Y",authDomain:"nba-quiz-edushow.firebaseapp.com",databaseURL:"https://nba-quiz-edushow-default-rtdb.europe-west1.firebasedatabase.app",projectId:"nba-quiz-edushow",appId:"1:611165713148:web:17052baac7c11c6e789d79"},dn=window.MEMAD_DIM,Yu=Qp[dn],wm=new URLSearchParams(location.search),zM=wm.get("net")==="local";Op(lm[dn]);var Gt=(i,t=document)=>t.querySelector(i),Vs=(i,t=document)=>[...t.querySelectorAll(i)],Se=Gt("#ui"),Tm=Gt("#labels"),Mn=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),$e={get(i,t){try{return JSON.parse(localStorage.getItem("memad-"+dn+"-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("memad-"+dn+"-"+i,JSON.stringify(t))}catch{}}},Ja=wm.has("practice"),kM=i=>/^\d{6}$/.test(i),Wn=$e.get("code","");kM(Wn)||(Wn="");location.hash&&history.replaceState(null,"",location.pathname+location.search);var Lc=i=>Jp(BM,dn+"-"+i,zM),st={name:$e.get("name",""),look:Cr($e.get("look","")),pet:$e.get("pet",{t:0,c:0,n:"",w:1}),room:$e.get("room",{w:dn==="h3"?0:5,f:0,i:dn==="h3"?24:33}),friends:$e.get("friends",[]),snd:$e.get("snd",1)};$e.get("look","")||(st.look=uc());var Zu=(i={})=>{let t={...st.pet,...i};return Lp(t.c,t.h,t.hc)},Un=()=>{$e.set("name",st.name),$e.set("look",hc(st.look)),$e.set("pet",st.pet),$e.set("room",st.room),$e.set("friends",st.friends.slice(-60)),$e.set("snd",st.snd)},ve="u"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-3),ki,GM=()=>{try{ki??(ki=new(window.AudioContext||window.webkitAudioContext)),ki.state==="suspended"&&ki.resume()}catch{}};addEventListener("pointerdown",GM,{passive:!0});function os(i,t="sine",e=.12,n=.13){!st.snd||!ki||i.forEach((s,r)=>{let a=ki.createOscillator(),o=ki.createGain(),l=ki.currentTime+r*.085;a.type=t,a.frequency.setValueAtTime(s,l),o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(e,l+.012),o.gain.exponentialRampToValueAtTime(8e-4,l+n),a.connect(o).connect(ki.destination),a.start(l),a.stop(l+n+.02)})}var de={tap:()=>os([620],"triangle",.07,.07),pop:()=>os([520,780],"sine",.1),msg:()=>os([880,1174],"sine",.09),win:()=>os([523,659,784,1046],"triangle",.13,.22),pt:()=>os([784,1046],"triangle",.11),lose:()=>os([440,370],"sine",.07,.2),go:()=>os([392,523,659,784,1046,1318],"sine",.09,.25),boing:()=>os([300,520],"sine",.06,.1)};function si(i){if(!(!st.snd||!Yu.voice||!window.speechSynthesis))try{speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i.replace(/״/g,"").replace(/מ־/g,"מ "));t.lang="he-IL",t.rate=.92;let e=speechSynthesis.getVoices().find(n=>/^(he|iw)/i.test(n.lang));e&&(t.voice=e),speechSynthesis.speak(t)}catch{}}{let i=!1;try{i=!!document.createElement("canvas").getContext("webgl2")}catch{}if(!i)throw Se.innerHTML='<div class="sheet"><h2>הממד הוא בתלת ממד, והדפדפן הזה לא מצליח להציג אותו</h2><p class="sm">אפשר לנסות דפדפן אחר או מכשיר אחר.</p></div>',new Error("no webgl2")}var wi=new Ua({canvas:Gt("#c"),antialias:!0,powerPreference:"high-performance"});wi.toneMapping=Mr;wi.toneMappingExposure=1.06;wi.shadowMap.enabled=!0;wi.shadowMap.type=Cs;var yn=new on(42,1,.1,160),un=1,Ge=1,Sc=Math.min(devicePixelRatio||1,2),Ju=()=>{un=innerWidth,Ge=innerHeight,wi.setPixelRatio(Sc),wi.setSize(un,Ge,!1),yn.aspect=un/Ge,yn.updateProjectionMatrix()};addEventListener("resize",Ju);Ju();var Tt={look:new L(0,1,0),d:9,pitch:.5,yaw:0,ox:0,oy:0,tl:new L(0,1,0),td:9,tp:.5,ty:0,snap:1};function VM(i){let t=Tt.snap?1:1-Math.exp(-4.5*i);Tt.snap=0,Tt.look.lerp(Tt.tl,t),Tt.d+=(Tt.td-Tt.d)*t,Tt.pitch+=(Tt.tp-Tt.pitch)*t,Tt.yaw+=(Tt.ty-Tt.yaw)*t;let e=Gt(".sheet",Se),n=0,s=0;if(e){let a=e.getBoundingClientRect();un>=820&&un>Ge||Ge<=480?n=a.right/2:s=(Ge-e.offsetHeight>0?e.offsetHeight:0)/2}Tt.ox+=(n-Tt.ox)*t,Tt.oy+=(s-Tt.oy)*t,yn.setViewOffset(un,Ge,-Tt.ox,Tt.oy,un,Ge);let r=Math.cos(Tt.pitch);yn.position.set(Tt.look.x+Math.sin(Tt.yaw)*r*Tt.d,Tt.look.y+Math.sin(Tt.pitch)*Tt.d,Tt.look.z+Math.cos(Tt.yaw)*r*Tt.d),yn.lookAt(Tt.look)}var Ac=new Ua({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Ac.setSize(144,144,!1);Ac.toneMapping=Mr;var Ec=new Zi,Uu=new on(26,1,.1,30);Ec.add(new Es("#ffffff","#a99ad6",2.1));{let i=new Rs("#fff",2.1);i.position.set(2,4,5),Ec.add(i)}function Bu(i,t,e,n=0){return Ec.add(i),Uu.position.set(Math.sin(n)*e,t+e*.12,Math.cos(n)*e),Uu.lookAt(0,t,0),Ac.render(Ec,Uu),i.removeFromParent(),Ac.domElement}var Fu={};function zr(i){if(Fu[i])return Fu[i];let t=new Rr(Cr(i),1);t.update(.016);let e=Bu(t.g,1,4.1,.22).toDataURL();return t.dispose(),Fu[i]=e}var fe="",Gi=null,Vi=null,hs=null,ee=null,On=!1,ot=null;var Te=0,ue=null,Ie=null,cm=null,zu=0,Zt=new Map,kr=new Set,hm=0,Fn=new L;function ku(i,t){let e=document.createElement("div");return e.className="lb "+i,e.innerHTML=`<b>${Mn(t)}</b>`,Tm.append(e),e}function Gu(i,t,e,n,s=1){Fn.set(t,e,n).project(yn);let r=Fn.z<1&&Math.abs(Fn.x)<1.3&&Math.abs(Fn.y)<1.3;if(i.style.display=r?"":"none",r){let a=(Fn.x+1)/2*un,o=(1-Fn.y)/2*Ge;i.style.transform=`translate(${a.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,-100%) scale(${s.toFixed(2)})`,i.style.zIndex=Math.round((1-Fn.z)*1e5)}}var Bs=class{constructor(t,e,n={}){this.id=t,this.bot=n.bot,this.me=n.me,this.r=e,this.mini=new Rr(Cr(e.l),!n.me),this.pos=this.mini.g.position,this.pos.set(e.x||0,0,e.z||0),this.tg=new L(e.tx??e.x??0,0,e.tz??e.z??0),this.sp=0,this.air=0,this.lb=ku(n.me?"me":"",e.n),this.petSet(e),this.sk=e.s&&e.s.k,this.ek=e.e&&e.e.k,this.seen=performance.now(),Gi.add(this.mini.g)}petSet(t){let e=`${t.pt||0}.${t.pc||0}.${t.pn||""}`;e!==this.pk&&(this.pk=e,this.pet&&(this.pet.dispose(),this.pl?.remove(),this.pet=null),t.pt&&(this.pet=new Ba(t.pt,t.pc,t.pn,!this.me),this.pet.g.position.set(this.pos.x-.9,0,this.pos.z-.4),Gi.add(this.pet.g),this.pl=t.pn?ku("pet",t.pn):null,this.v=void 0))}upd(t){let e=this.r;this.r=t,this.seen=performance.now(),t.l!==e.l&&this.mini.set(Cr(t.l)),t.n!==e.n&&(this.lb.firstChild.textContent=t.n),this.petSet(t),t.tx!=null&&(t.x!==e.x||t.z!==e.z||t.tx!==e.tx||t.tz!==e.tz)&&(this.tg.set(t.tx,0,t.tz),Math.hypot(t.x-this.pos.x,t.z-this.pos.z)>3.5&&this.pos.set(t.x,0,t.z)),t.s&&t.s.k!==this.sk&&(this.sk=t.s.k,zm(this,t.s)),t.e&&t.e.k!==this.ek&&(this.ek=t.e.k,t.e.i&&this.mini.emote(t.e.i)),this.lb.classList.toggle("busy",!!t.b)}bubble(t,e){let n=e?["✏️",e]:ii[t];if(!n)return;this.lb.querySelector("p")?.remove();let s=document.createElement("p");s.textContent=e||n[0]+" "+n[1],this.lb.prepend(s),clearTimeout(this.bt),this.bt=setTimeout(()=>s.remove(),5200)}tick(t){let e=this.tg.x-this.pos.x,n=this.tg.z-this.pos.z,s=Math.hypot(e,n),r=0;if(s>.07){r=Math.min(fe==="home"?3.1:4.6,s*5+.6);let l=Math.min(r*t,s);this.pos.x+=e/s*l,this.pos.z+=n/s*l,this.mini.wantYaw=Math.atan2(e,n)}else this.mv&&this.me&&fe==="world"&&setTimeout(()=>Br(1),60),this.faceTo!=null&&(this.mini.wantYaw=this.faceTo);this.mv=s>.07,Vi&&fe==="world"&&Vi.fix(this.pos),this.me&&s>.07&&(this.stuck=Math.hypot(this.pos.x-(this.lx??0),this.pos.z-(this.lz??0))<.006?(this.stuck||0)+t:0,this.lx=this.pos.x,this.lz=this.pos.z,this.stuck>.35&&(this.tg.copy(this.pos),this.stuck=0,Br(1)));let a=fe==="world"?Bp:$p;this.pos.y+=(a(this.pos.x,this.pos.z)-this.pos.y)*(1-Math.exp(-16*t));let o=0;if(fe==="world")if(Oi.find(c=>Math.hypot(this.pos.x-c.x,this.pos.z-c.z)<c.r)){this.tt=(this.tt||0)+t;let c=Math.abs(Math.sin(this.tt*3.6));o=.3+c*2.1,this.me&&c<.12&&this.tt-(this.tb||0)>.4&&(this.tb=this.tt,de.boing())}else this.tt=this.tb=0;this.mini.update(t,r,o),this.pet&&this.petStep(t,a)}petStep(t,e){let n=this.pet.g.position,s=this.pos,r=1.15;if(fe==="world"){let a=Oi.find(o=>Math.hypot(this.pos.x-o.x,this.pos.z-o.z)<o.r+.5);if(a){let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l)||1,h=a.r+.95;c>9&&n.set(a.x+h,0,a.z+.4),s={x:a.x+o/c*h,z:a.z+l/c*h},r=.25}}if(this.pet.update(t,s,e,r),fe==="world")for(let a of Oi){let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l),h=a.r+.7;c<h&&(n.x=a.x+(c?o/c:1)*h,n.z=a.z+(c?l/c:0)*h)}}tags(){let t=yn.position.distanceTo(this.pos),e=Math.min(1.1,Math.max(.8,13/t)),n=this.pos.y+this.mini.H+this.mini.in.position.y+.22;if(this.top=n,Gu(this.lb,this.pos.x,n,this.pos.z,e),this.pl)if(t<15&&(this.me||fe==="home"||t<13)){let s=this.pet.g.position;Gu(this.pl,s.x,s.y+this.pet.H+.12+this.pet.in.position.y,s.z,e)}else this.pl.style.display="none"}vis(t){t!==this.v&&(this.v=t,this.mini.g.visible=t,this.pet&&(this.pet.g.visible=t),this.lb.style.visibility=t?"":"hidden",this.pl&&(this.pl.style.visibility=t?"":"hidden"))}drop(){this.mini.dispose(),this.pet?.dispose(),this.lb.remove(),this.pl?.remove(),clearTimeout(this.bt)}},ju=()=>({n:st.name,l:hc(st.look),pt:st.pet.w?st.pet.t:0,pc:Zu(),pn:st.pet.w&&st.pet.t?st.pet.n:""});function Am(){for(let i of Zt.values())i.drop();Zt.clear(),Vs(".lb",Tm).forEach(i=>i.remove())}var Vu=performance.now(),bc=0,um=0;function Em(i){requestAnimationFrame(Em);let t=(i-Vu)/1e3;Vu=i;let e=Math.min(t,.05);if(Te+=e,t<.5&&(bc+=(t-bc)*.03,Te-um>4&&(um=Te,bc>.034&&(Sc>1?(Sc=Math.max(1,Sc-.5),Ju()):wi.shadowMap.enabled&&(wi.shadowMap.enabled=!1,Gi?.traverse(n=>{n.material&&(n.material.needsUpdate=!0)}))))),!!Gi){fe==="world"?Um(e):HM(e);for(let n of Zt.values())n.tick(e);if((fe==="world"?Vi:hs).update(Te),fe==="world"){let n=Gi.userData.sun;n.target.position.copy(Tt.look),n.position.set(Tt.look.x+7,14,Tt.look.z+8)}VM(e),wi.render(Gi,yn);for(let n of Zt.values())n.tags();if(fe==="world")for(let n of Xe)n.lb&&(ue&&ue.pl.includes(ve)&&qa(ot,n)?n.lb.style.display="none":Gu(n.lb,n.x,n.n>2?.9:2.05,n.n>2?n.z-n.r*.6:n.z-n.r,Math.min(1,15/yn.position.distanceTo(Fn.set(n.x,0,n.z)))))}}var zs=[],Wa=null;function Qu(i){Bn(),qM(),fe="home",Am(),hs?.dispose(),hs=wu(dn,st.room),Gi=hs.scene,ot=new Bs("me",{...ju(),pt:st.pet.t,pn:st.pet.t?st.pet.n:"",x:.3,z:.6},{me:1}),ot.mini.yaw=.15,ot.faceTo=.15,Zt.set("me",ot),Tt.snap=1,i?Fr():Ku(),Cm()}function dm(){let i=wu(dn,st.room);for(let t of Zt.values())i.scene.add(t.mini.g),t.pet&&i.scene.add(t.pet.g);hs.dispose(),hs=i,Gi=i.scene}function HM(){let i=Gt(".design",Se);if(zs.length){let t=zs[0];if(ot.tg.set(t[0],0,t[1]),Math.hypot(ot.pos.x-t[0],ot.pos.z-t[1])<.25&&(zs.shift(),!zs.length&&Wa)){let e=Wa;Wa=null,e()}Tt.tl.set(ot.pos.x,ot.pos.y+1,ot.pos.z*.5+.4),Tt.td=Ur(6),Tt.tp=.32,Tt.ty=.15}else if(i){let t=i.dataset.tab==="room",e=i.dataset.tab==="pet";t?(Tt.tl.set(-.1,1.6,-.4),Tt.td=Ur(6.6),Tt.tp=.34,Tt.ty=.2):(Tt.tl.set(ot.pos.x-(e?.35:0),.92,ot.pos.z),Tt.td=Ur(e?3.3:2.5,3.1),Tt.tp=.13,Tt.ty=0),ot.faceTo=i.dataset.tab==="k"?Math.PI-.55:Math.sin(Te*.7)*.35}else Tt.tl.set(.35,1.35,0),Tt.td=Ur(6.9),Tt.tp=.34,Tt.ty=.16,ot.faceTo=.15}function Ur(i,t=0){let e=Gt(".sheet",Se),n=e&&(un>=820&&un>Ge||Ge<=480),s=n?un-e.getBoundingClientRect().right:un,r=e&&!n?Ge-e.offsetHeight:Ge,a=Math.tan(yn.fov*Math.PI/360);return Math.max(i/2/(a*s/Ge),i*.62/2/(a*r/Ge),t)}function ja(i=""){return`<div class="top"><h1>${Yu.name}</h1><span class="sp"></span>${i}<button class="ic" data-a="snd" aria-label="צלילים">${st.snd?"🔊":"🔇"}</button></div>`}function Ku(){if(Se.innerHTML=ja('<span class="cnt" hidden></span>')+`<div class="homeb"><p class="here" role="status" hidden></p><button class="btn hot big" data-a="enter">להיכנס לממד ✨</button><div class="r"><button class="btn pale" data-a="design">🎨 לעצב</button><button class="btn pale" data-a="pet">${st.pet.t?za[st.pet.t]+" "+(st.pet.w?"באה איתי":"נשארת בבית"):"🐾 להביא חיה"}</button><button class="btn pale" data-a="room">🛋️ החדר</button></div></div>`,ks(),st.pet.t){let i=Gt("[data-a=pet]",Se);i.textContent=`${za[st.pet.t]} ${st.pet.n||dc[st.pet.t]}`}}var Rm=[["b","🫧","גוף",["b","p"]],["e","👀","פנים",["e","m"]],["r","💇","תסרוקת",["r"]],["t","🐰","אוזניים",["t"]],["w","👕","בגדים",["w"]],["h","🧢","כובעים",["h"]],["g","🕶️","משקפיים",["g"]],["n","🎀","צוואר",["n"]],["k","🎒","על הגב",["k"]],["d","🎈","ביד",["d"]],["pet","🐾","חיה",[]],["room","🛋️","החדר",[]]],Si="b",Rc=0;function Fr(i){i&&(Si=i);let t=!st.name;Se.innerHTML=ja('<span class="cnt" hidden></span><button class="ic" data-a="dice" aria-label="הפתעה">🎲</button>')+`<div class="sheet design" data-tab="${Si}"><div class="field"><input id="nm" maxlength="12" autocomplete="off" placeholder="השם שלך (רק שם פרטי)" value="${Mn(st.name)}" aria-label="שם פרטי"><button class="btn mint" data-a="done">${t?"זה אני!":"סיימתי"}</button></div><div class="tabs">${Rm.map(e=>`<button data-tab="${e[0]}" class="${e[0]===Si?"on":""}">${e[1]} ${e[2]}</button>`).join("")}</div><div class="opts"></div></div>`,Gt("#nm").oninput=e=>{st.name=mc(e.target.value),ot.lb.firstChild.textContent=st.name||"?",Gt(".field").classList.remove("bad"),Un()},ks(),Gt("#nm").onkeydown=e=>{e.key==="Enter"&&e.target.blur()},ls()}var Nr=(i,t,e=je)=>`<div class="strip">${e.map((n,s)=>`<button class="sw ${s===t?"on":""}" style="background:${n}" data-f="${i}" data-i="${s}" aria-label="צבע ${s+1}"></button>`).join("")}</div>`;function ls(i){let t=Gt(".opts",Se);if(!t)return;let e=i?Vs(".strip",t).map(c=>c.scrollLeft):[],n=i?t.scrollTop:0,s=Rm.find(c=>c[0]===Si),r="";if(Si==="pet")r=`<div class="strip">${dc.map((c,h)=>`<button class="op ${h===st.pet.t?"on":""}" data-pet="${h}"><div>${h?za[h]:"✖️"}<span>${h?c:"בלי חיה"}</span></div></button>`).join("")}</div>`,st.pet.t&&(r+=Nr("petc",st.pet.c,Oa)+`<p class="sm">💇 תסרוקת לחיה</p><div class="strip">${Array.from({length:Pp+1},(c,h)=>`<button class="op ${(st.pet.h|0)===h?"on":""}" data-ph="${h}" aria-label="תסרוקת ${h}"><canvas width="144" height="144"></canvas></button>`).join("")}</div>`+(st.pet.h?Nr("phc",st.pet.hc|0):"")+`<div class="field"><input id="pn" maxlength="10" autocomplete="off" placeholder="איך קוראים לחיה?" value="${Mn(st.pet.n)}" aria-label="שם החיה"></div><button class="btn ${st.pet.w?"mint":"pale"}" data-a="petgo">${st.pet.w?"✓ באים יחד לממד":"החיה מחכה בבית"}</button>`);else if(Si==="room")r=`<p class="sm">קירות</p>${Nr("rw",st.room.w,Ir.wall)}<p class="sm">רצפה</p>${Nr("rf",st.room.f,Ir.floor)}<div class="strip">${Ir.items.map((c,h)=>`<button class="op ${st.room.i>>h&1?"on":""}" data-ri="${h}"><div>${["🎈","🚩","⛺","🏀","🏆","🪴"][h]}<span>${c}</span></div></button>`).join("")}</div>`;else for(let c of s[3]){r+=`<div class="strip">${Array.from({length:Er[c].n},(f,u)=>c==="t"&&u>4&&u<8&&st.look.t!==u?"":`<button class="op ${st.look[c]===u?"on":""}" data-f="${c}" data-i="${u}" aria-label="אפשרות ${u+1}"><canvas width="144" height="144"></canvas></button>`).join("")}</div>`,c==="b"&&(r+=Nr("c",st.look.c));let h=Er[c].c;h&&st.look[c]&&(r+=Nr(h,st.look[h]))}t.innerHTML=r,Vs(".strip",t).forEach((c,h)=>c.scrollLeft=e[h]||0),t.scrollTop=n;let a=Gt("#pn");a&&(a.oninput=()=>{st.pet.n=mc(a.value).slice(0,10),Un(),Va()});let o=++Rc,l=Vs("canvas",t).map(c=>[c,c.parentNode.dataset]);(function c(){if(o!==Rc||!l.length)return;let[h,f]=l.shift();if(f.ph!==void 0){let _=new Ba(st.pet.t,Zu({h:+f.ph}),"",1);return _.update(.016,{x:0,z:.1}),_.g.rotation.y=.5,h.getContext("2d").drawImage(Bu(_.g,_.H*.52,1.55+_.H*1.55),0,0),_.dispose(),void requestAnimationFrame(c)}let u={...st.look,[f.f]:+f.i};(f.f==="t"||f.f==="r")&&(u.h=0),f.f==="e"&&(u.g=0);let d=new Rr(u,1);d.update(.016);let g={e:[1,2.5],m:[.85,2.3],g:[1,2.7],h:[1.15,3.5],t:[1.1,3.6],r:[1.02,3.5,.55],n:[.8,2.9],k:[.85,3.8,2.6],d:[.95,4]}[f.f]||[.85,3.7];h.getContext("2d").drawImage(Bu(d.g,...g),0,0),d.dispose(),requestAnimationFrame(c)})()}function Va(){ot.petSet({pt:st.pet.t,pc:Zu(),pn:st.pet.t?st.pet.n:""})}function fm(){ot.mini.set(st.look),Un()}var Mi=new Map,td={},Ws=null,Ga=0;async function Cm(){if(!(Ws||Ga||!Wn||Ja)){Ga=1;try{let i=await Lc(Wn);if(fe!=="home"){Ga=0;return}Mi.clear();let t=1;setTimeout(()=>{t=0},1500),Ws=i.child("players",(e,n)=>{e===ve||!n||!n.n||(Mi.set(e,{n:n.n,l:n.l,s:performance.now()}),ks(),t||Im(n))},(e,n)=>{let s=Mi.get(e);s&&n?(s.s=performance.now(),n.n&&(s.n=n.n)):n&&n.n&&e!==ve&&(Mi.set(e,{n:n.n,l:n.l,s:performance.now()}),ks())},e=>{let n=Mi.get(e);n&&(td[n.n]=performance.now()),Mi.delete(e),ks()}),ks()}catch(i){if(ka(i)&&(Wn="",$e.set("code",""),fe==="home"))return Ga=0,Dc("הקוד התחלף. מה הקוד החדש?")}Ga=0}}function WM(){Ws?.(),Ws=null}setInterval(()=>{if(fe!=="home"||!Ws||document.hidden)return;let i=performance.now(),t=0;for(let[e,n]of Mi)i-n.s>8e4&&(Mi.delete(e),t=1);t&&ks()},1e4);function ks(){if(fe!=="home")return;let i=Mi.size,t=Gt(".cnt",Se),e=Gt(".here",Se);if(t&&(t.hidden=!Ws,t.textContent="👥 "+i),e){e.hidden=!Ws;let n=[...Mi.values()].map(s=>Mn(s.n));e.innerHTML=i?`<b>${i===1?"ילד אחד בממד עכשיו":i+" ילדים בממד עכשיו"}</b><br>${n.slice(0,4).join(", ")}${i>4?` ועוד ${i-4}`:""}`:"אין כרגע ילדים בממד. אפשר להיכנס ראשונים!"}}function Im(i){performance.now()-(td[i.n]||-1e9)<2e4||ue||Ie||Gt(".gate",Se)||Gt(".inv",Se)||(de.msg(),Hi(`<img src="${zr(i.l)}" alt=""><div><b>${Mn(i.n)}</b> בממד עכשיו!</div>`,3e3))}var Tn="",yc=0,Mc=0;function Dc(i){Qu(),Tn="",Ha(i)}function Ha(i,t){let e=dn==="h3"?"הכיתה":"הגן";Se.innerHTML=ja()+`<div class="sheet gate"><h2>${i||`מה הקוד של ${e}?`}</h2><div class="pin ${t?"bad":""}" dir="ltr" role="status" aria-label="הוקלדו ${Tn.length} ספרות מתוך 6">${[0,1,2,3,4,5].map(n=>`<i class="${n<Tn.length?"f":""}">${Tn[n]||""}</i>`).join("")}</div><div class="pad" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join("")}<span></span><button data-k="0">0</button><button data-k="x" aria-label="מחיקה">⌫</button></div></div>`}async function Hu(i){if(yc||!Gt(".gate",Se)||(i==="x"?Tn=Tn.slice(0,-1):Tn.length<6&&(Tn+=i),de.tap(),Ha(),Tn.length<6))return;yc=1,Ha("בודקים…");let t=null;try{await Lc(Tn)}catch(s){t=s}if(!t){Wn=Tn,$e.set("code",Tn),Mc=0,yc=0,Tn="",de.win(),ot.mini.emote("dance"),st.name?Ku():Fr(),Cm();return}let e=ka(t);e||console.warn("memad: gate",t.message),e&&Mc++,Tn="",de.lose(),ot.mini.emote("sad");let n=e?"הקוד לא נכון. ננסה שוב?":"אין חיבור. בודקים את האינטרנט ומנסים שוב.";Ha(n,1),si(n),e&&Mc>=5&&(await $a(15e3),Mc=3,Gt(".gate",Se)&&Ha()),yc=0}addEventListener("keydown",i=>{Gt(".gate",Se)&&(/^\d$/.test(i.key)?Hu(i.key):i.key==="Backspace"&&Hu("x"))});var zi=Gt("#fade"),$a=i=>new Promise(t=>setTimeout(t,i));async function XM(){if(!st.name)return $M();Se.innerHTML=ja(),de.go(),ot.petSet(ju());let i=Pm();zs=[[2.7,.95],[7.7,.95],[9.35,.95]],await new Promise(t=>{Wa=t,setTimeout(t,6500)}),zi.textContent="",zi.style.background=dn==="h3"?"#d9ccff":"#ffe9b8",zi.classList.add("on"),await $a(430),zi.textContent="נכנסים…",await i,zs=[],Wa=null,!ee&&!On?Dc("הקוד התחלף. מה הקוד החדש?"):ed(),await $a(200),zi.textContent="",zi.classList.remove("on")}function $M(){Fr("b"),Gt(".field").classList.add("bad"),Gt("#nm").focus(),si("איך קוראים לך?")}async function Pm(){if(On=!1,ee=null,Ja){On=!0;return}try{ee=await Lc(Wn)}catch(i){if(ka(i)){Wn="",$e.set("code","");return}console.warn("memad: offline",i&&i.message),On=!0}}var wc=[];function ed(){Bn(),fe="world",Am(),hs?.dispose(),hs=null,Vi??(Vi=Xp(dn)),Gi=Vi.scene;let i={...ju(),x:0,z:-15,tx:(Math.random()-.5)*4,tz:-6.2+Math.random(),b:0,pad:0};ot=new Bs(ve,i,{me:1}),ot.mini.yaw=0,Zt.set(ve,ot),zu=Te;for(let e of Xe)e.lb=ku("pad",""),e.txt="";if(Tt.snap=1,Tt.zoom=Tt.zoom||1,Tt.tl.set(0,1,-9),Um(0),YM(),de.pop(),ee){bi=0;let e=Lm=()=>{if(!ee)return;let n=$e.get("mine",[]);for(let s of n)s!==ve&&ee.remove("players/"+s);$e.set("mine",[ve]),ee.disc("players/"+ve),ee.set("players/"+ve,{...ot.r,x:+ot.pos.x.toFixed(2),z:+ot.pos.z.toFixed(2)}).then(()=>Xu||ee?.set("players/"+ve+"/s",{i:-1,k:"0",t:"·"}).then(()=>{Xu=!0})).catch(()=>{})};wc.push(ee.conn(n=>{for(let s of Zt.values())s.seen=performance.now();n&&fe==="world"&&!bi&&e()})),wc.push(ee.child("players",(n,s)=>{n!==ve&&s&&s.n&&!Zt.has(n)&&fe==="world"&&Zt.size<48&&(Zt.set(n,new Bs(n,s)),Tc(),Te-zu>3&&Im(s))},(n,s)=>{if(n!==ve&&s&&s.n){let r=Zt.get(n);r?r.upd(s):Zt.set(n,new Bs(n,s))}},n=>{if(n!==ve&&Zt.get(n)&&(td[Zt.get(n).r.n]=performance.now()),n===ve){!bi&&!document.hidden&&setTimeout(()=>{fe==="world"&&!bi&&e()},600);return}let s=Zt.get(n);s&&(s.drop(),Zt.delete(n),Tc(),Ie===n&&Bn())})),wc.push(ee.child("inv/"+ve,(n,s)=>KM(n,s),()=>{},()=>{cm&&(cm=null,Gt(".inv")?.remove())})),ee.disc("inv/"+ve),ee.once("games").then(n=>{for(let s in n||{})n[s].c>Date.now()-36e5||ee.remove("games/"+s)}).catch(()=>{})}WM(),(On?[..._m,...Yu.bots.slice(0,3).map(e=>({n:e}))]:_m).forEach((e,n)=>{let s=e.l?{...Cr(""),...e.l}:uc(),r=n*2.3+1,a=e.l?0:1+n%8,o=new Bs("z"+n,{n:e.n,l:hc(s),x:Math.sin(r)*5,z:Math.cos(r)*4+2,pt:a,pc:n%Oa.length,pn:""},{bot:1});o.nx=Te+1+n,Zt.set("z"+n,o)}),Tc(),On&&Hi(`<p class="sm">${Ja?"זה ממד לאימון.":"אין כרגע חיבור לחברים."} בינתיים משחקים עם ממדונים של המחשב.</p>`,7e3)}function qM(){fe==="world"&&(ue&&Hs(!0),wc.splice(0).forEach(i=>i&&i()),ee&&(ee.undisc("players/"+ve),ee.remove("players/"+ve),ee.remove("inv/"+ve)),ee=null,Ie=null,Xe.forEach(i=>i.lb=null))}var bi=0,Lm=null,Wu=null,pm=0;function Dm(){fe!=="world"||!ee||bi||(ue&&Hs(!0),bi=1,ee.remove("players/"+ve),ee.remove("inv/"+ve))}function Nm(){clearTimeout(Wu);for(let i of Zt.values())i.seen=performance.now();bi&&(bi=0,fe==="world"&&ee&&Lm?.())}addEventListener("pagehide",Dm);addEventListener("pageshow",i=>{i.persisted&&Nm()});document.addEventListener("visibilitychange",()=>{clearTimeout(Wu),document.hidden?Wu=setTimeout(Dm,12e3):Nm()});setInterval(()=>{let i=performance.now(),t=i-pm;if(pm=i,!(fe!=="world"||!ee||bi||document.hidden)){Xs({e:{i:"",k:Math.random().toString(36).slice(2,6)}});for(let e of[...Zt.values()])e.me||e.bot||(t>32e3?e.seen=i:i-(e.seen||i)>75e3&&ee.remove("players/"+e.id))}},2e4);async function Nc(){fe!=="world"||zi.classList.contains("on")||(zi.classList.add("on"),await $a(400),Qu(),await $a(120),zi.classList.remove("on"))}var Xs=i=>{Object.assign(ot.r,i),bi||ee?.update("players/"+ve,i).catch(()=>{})},mm=0,gm=null;function Br(i){let t=performance.now();if(clearTimeout(gm),!i&&t-mm<330){gm=setTimeout(()=>Br(1),340);return}mm=t,fe==="world"&&Xs({x:+ot.pos.x.toFixed(2),z:+ot.pos.z.toFixed(2),tx:+ot.tg.x.toFixed(2),tz:+ot.tg.z.toFixed(2)})}function us(i,t){if(ue&&ue.st==="play")return;let e={x:i,z:t};Vi.fix(e),ot.tg.set(e.x,0,e.z),ot.faceTo=null,Br()}var Uc=()=>[...Zt.values()].filter(i=>!kr.has(i.id));function Tc(){let i=Gt(".cnt");i&&(i.textContent=On?"🤖 אימון":"👥 "+[...Zt.values()].filter(t=>!t.bot).length)}var Ou=0;setInterval(async()=>{if(!(!On||Ja||!Wn||fe!=="world"||ue||Ie||Ou||document.hidden)){Ou=1;try{let i=await Lc(Wn);On&&fe==="world"&&!ue&&!Ie&&(On=!1,ee=i,ed(),Hi('<p class="sm">התחברנו! עכשיו רואים את כולם.</p>'))}catch(i){ka(i)&&(Wn="",$e.set("code",""),Nc().then(()=>Dc("הקוד התחלף. מה הקוד החדש?")))}Ou=0}},15e3);function YM(){Se.innerHTML=ja('<span class="cnt"></span>').replace("<h1>",'<button class="ic" data-a="home" aria-label="הביתה">🏠</button><h1>')+'<div class="dock"><button class="ic" data-em="wave" aria-label="נפנוף">👋</button><button class="ic" data-em="jump" aria-label="קפיצה">🦘</button><button class="ic" data-a="sayall" aria-label="לדבר">💬</button><button class="ic" data-em="dance" aria-label="ריקוד">🕺</button><button class="ic" data-em="spin" aria-label="סיבוב">🌀</button></div>',Tc()}var Vn={};addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(Vn[i.key]=1)});addEventListener("keyup",i=>{delete Vn[i.key]});addEventListener("blur",()=>{for(let i in Vn)delete Vn[i]});var Hn=null;function Um(i){let t=(Vn.ArrowRight||Vn.d?1:0)-(Vn.ArrowLeft||Vn.a?1:0),e=(Vn.ArrowDown||Vn.s?1:0)-(Vn.ArrowUp||Vn.w?1:0);if((t||e)&&!Ie){let a=Math.hypot(t,e);us(ot.pos.x+t/a*1.6,ot.pos.z+e/a*1.6)}else if(Hn&&Hn.move){let a=qu(Hn.x,Hn.y);a&&us(a.x,a.z)}let n=Ur(un<Ge?8.2:13,10.5),s=!1,r=ue?Uc().filter(a=>ue.pl.includes(a.id)):Ie&&Zt.get(Ie)?[ot,Zt.get(Ie)]:null;if(r&&r.length>1){let a=0,o=0;r.forEach(l=>{a+=l.pos.x/r.length,o+=l.pos.z/r.length}),Tt.tl.set(a,1.3,o),Tt.td=Ur(r.length>2?6.6:4.6,6),s=o<1&&Math.abs(a)<5,Tt.tp=.3;for(let l of r)l.faceTo=r.length>2?Math.atan2(a-l.pos.x,o-l.pos.z)*.5:Math.atan2(a-l.pos.x,o-l.pos.z+.9)}else Tt.tl.set(ot.pos.x*.94,1+ot.pos.y*.6,ot.pos.z-.6),Tt.td=n*Tt.zoom,Tt.tp=.62;Vi.mid(!s);for(let a of Zt.values()){let o=r&&r.length>1&&!r.includes(a)&&a.pos.z>Tt.tl.z+.6&&a.pos.z<Tt.tl.z+Tt.td&&Math.abs(a.pos.x-Tt.tl.x)<4;a.vis(!o&&!kr.has(a.id))}ot.pos.z<-14.5&&ot.tg.z<-14.5&&Math.abs(ot.pos.x)<1.4&&Te-zu>4&&Nc(),ZM(i),Te-hm>.3&&(hm=Te,JM())}var _m=[{n:"רובי 🤖",l:{b:2,c:13,t:3,tc:0,e:0,m:0,p:4,pc:2}},{n:"רובינה 🤖",l:{b:0,c:13,e:0,m:0,h:0,w:5,wc:10,n:3,nc:9,r:12,rc:9}},{n:"גיזמו 🤖",l:{b:4,c:13,t:3,tc:5,e:3,m:2,n:2,nc:6}}];function nd(i,t,e){if(!i||i.busy)return;let n=s=>{let r=[...Zt.values()].filter(o=>o.bot&&o.goal&&o.goal.p===s).length,a=r*2.1+.6;i.goal={p:s,x:s.x+Math.sin(a)*s.r*.45,z:s.z+Math.cos(a)*s.r*.45,t:Te+30},i.follow=0,e&&us(s.x-s.r*.4,s.z+.2)};if(t===35)i.goal=null,i.follow=Te+40;else if(t===36){let s=Oi.slice().sort((r,a)=>Math.hypot(r.x-ot.pos.x,r.z-ot.pos.z)-Math.hypot(a.x-ot.pos.x,a.z-ot.pos.z))[0];i.follow=0,i.goal={x:s.x+.5,z:s.z,t:Te+14},e&&us(s.x-.5,s.z)}else if(t===37||t===38)n(Xe.find(s=>s.id===t-34));else if(Au[t]){let s=Xe.find(r=>r.g===Au[t]);if(s)n(s);else return!1}else if(t===14)n(Xe.filter(s=>s.n===2).sort((s,r)=>Math.hypot(s.x-ot.pos.x,s.z-ot.pos.z)-Math.hypot(r.x-ot.pos.x,r.z-ot.pos.z))[0]);else return!1;return!0}function Cc(i,t,e){i.r.s={i:t,to:e,k:Math.random()},zm(i,i.r.s)}function ZM(){let i=[...Zt.values()].filter(n=>n.bot),t=i.filter(n=>!n.busy&&Ie!==n.id),e=Xe.find(n=>n.id===ot.r.pad);if(!e||ue)ot.pt0=Te;else if(Te-(ot.pt0??Te)>(On?.6:3)){let n=Uc().filter(r=>r.me||(r.bot?r.goal&&r.goal.p===e:r.r.pad===e.id&&!r.r.b)).length,s=e.n-n;for(let r of t)if(s>0&&!(r.goal&&r.goal.p===e)){nd(r,0);let a=e.n-s;r.goal={p:e,x:e.x+Math.cos(a*2.1)*e.r*.5,z:e.z+Math.sin(a*2.1)*e.r*.4,t:Te+20},r.follow=0,s--}}for(let n of i){if(n.busy)continue;if(n.goal&&Te>n.goal.t&&(n.goal=null),n.follow&&Te>n.follow&&(n.follow=0),n.goal){n.tg.set(n.goal.x,0,n.goal.z),n.faceTo=null,n.nx=Te+2;continue}if(n.follow){let r=n.pos.x-ot.pos.x,a=n.pos.z-ot.pos.z,o=Math.hypot(r,a)||1;o>1.7&&n.tg.set(ot.pos.x+r/o*1.45,0,ot.pos.z+a/o*1.45),n.nx=Te+2;continue}if(Te<n.nx||Ie===n.id)continue;n.nx=Te+3.5+Math.random()*6,n.faceTo=null;let s=Math.random();if(s<.16)n.mini.emote(["wave","jump","dance","spin"][Math.random()*4|0]);else if(s<.27)Cc(n,[0,30,31,14,3][Math.random()*5|0]);else if(s<.36){let r=Oi[Math.random()*2|0];n.tg.set(r.x,0,r.z)}else{let r={x:(Math.random()-.5)*20,z:(Math.random()-.4)*12};Vi.fix(r),Xe.some(a=>Math.hypot(r.x-a.x,r.z-a.z)<a.r+.4)||n.tg.set(r.x,0,r.z)}}}var qa=(i,t)=>Math.hypot(i.pos.x-t.x,i.pos.z-t.z)<t.r*.95;function JM(){let i=Xe.find(e=>qa(ot,e)),t=i&&!ue?i.id:0;ot.r.pad!==t&&Xs({pad:t});for(let e of Xe){let n=Uc().filter(o=>!o.r.b&&!o.busy&&qa(o,e)&&(o.me?!ue:o.bot?o.goal&&o.goal.p===e:o.r.pad===e.id)).sort((o,l)=>o.id<l.id?-1:1),s=n.filter(o=>!o.bot).length,r=e.n>2?`מ־${e.n} יוצא 1`:`${vn[e.g].icon} ${vn[e.g].name}`,a=r+(n.length?`  ${Math.min(n.length,e.n)}/${e.n}`:"");e.txt!==a&&e.lb&&(e.txt=a,e.lb.firstChild.textContent=a),s&&n.length>=e.n&&n[0]===ot&&!ue?(e.w=(e.w||0)+1,e.w>(e.n>2?4:2)&&(e.w=0,sd(e.g,n.slice(0,e.n),!0))):e.w=0}}var Os={},Xu=!1,Ya="",xm=0,Fm=(i,t)=>t?Mn(t):`${ii[i][0]} ${ii[i][1]}`,Om=[20,21,30,31,26,14];function Bm(i,t,e,n){(Os[i]??(Os[i]=[])).push([t,e,n||""]),Os[i]=Os[i].slice(-12)}function zm(i,t){if(kr.has(i.id))return;let e="";if(t.t){if(t.t==="·"||(e=Eu(t.t).t,!e))return}else if(!ii[t.i])return;i.bubble(t.i,e),t.to===ve&&(Bm(i.id,0,t.i,e),de.msg(),si(e||ii[t.i][1]),Ie===i.id?Gs(i.id):ue||Hi(`<img src="${zr(i.r.l)}" alt=""><div><b>${Mn(i.r.n)}</b><br>${Fm(t.i,e)}</div><button class="btn mint" data-t="${i.id}">לענות</button>`,7e3))}function km(i,t,e){let n={i,k:Math.random().toString(36).slice(2,7)};if(t&&(n.to=t),e&&(n.t=e),Xs({s:n}),ot.bubble(i,e),de.pop(),si(e||ii[i][1]),t){Bm(t,1,i,e);let s=Zt.get(t);if(s&&s.bot){let r=e?Ru(e):i;if(r!=null&&nd(s,r,r!==35)){Bn(),s.faceTo=null,setTimeout(()=>{Zt.get(t)===s&&Cc(s,26,ve)},700);return}let a=e?Om:ii[i][2];setTimeout(()=>{Zt.get(t)===s&&Cc(s,a[Math.random()*a.length|0]??30,ve)},1300+Math.random()*900)}}}function Gm(i,t){let e=t?Ru(t):i;if(e==null)return;let n=[...Zt.values()].filter(a=>a.bot&&!a.busy),s=e===37?2:e===38?3:1,r=0;for(let a of n)if(r<s&&nd(a,e)){let o=500+r++*350;setTimeout(()=>Cc(a,26),o)}}function Vm(){let i=Gt("#tx");if(!i)return;let t=performance.now(),e=Eu(i.value);if(e.why==="empty")return i.focus();if(t-xm<1200)return;if(e.why){de.lose();let s=e.why==="info"?"בלי מספרי טלפון, כתובות וקישורים. שומרים על עצמנו.":"אי אפשר לשלוח את זה. ננסה במילים נעימות?";Gt(".wr").classList.remove("bad"),i.offsetWidth,Gt(".wr").classList.add("bad"),Gt(".wn").textContent=s,si(s);return}xm=t,Ya="",i.value="";let n=Ie;km(-1,n,e.t),n?Ie&&Gs(n):(i.blur(),Bn(),Gm(-1,e.t))}var Or="play",$u=0;function id(i){let t=Zt.get(i);if(!t||ue)return;Ie!==i&&(Ya=""),Ie=i,Or=(Os[i]||[]).some(r=>!r[0])?"say":"play";let e=ot.pos.x-t.pos.x,n=ot.pos.z-t.pos.z,s=Math.hypot(e,n)||1;if(s>2||s<1.2){let r=ot.pos.x>=t.pos.x?1:-1;us(t.pos.x+r*1.75,t.pos.z+.25)}t.bot&&(t.tg.copy(t.pos),t.nx=Te+30),de.tap(),Gs(i)}var jM=()=>Xu||On?'<div class="field wr"><input id="tx" maxlength="60" autocomplete="off" enterkeyhint="send" placeholder="לכתוב משהו…" aria-label="לכתוב הודעה"><button class="btn mint" data-a="send">שליחה</button></div><p class="wn sm" role="status"></p>':"",vm=(i,t="")=>`<div class="say ${t}">${i.map(e=>`<button data-s="${e}"><i>${ii[e][0]}</i>${ii[e][1]}</button>`).join("")}</div>`;function Gs(i){let t=Zt.get(i),e=document.activeElement?.id==="tx";Gt(".sheet",Se)?.remove(),Gt(".dock")?.style.setProperty("display","none");let n=i?Os[i]||[]:[],s=n.at(-1),r=document.createElement("div");r.className="sheet talk";let a=jp[dn],o=i&&Or==="play"?`<div class="gl">${om[dn].map(c=>`<button data-g="${c}"><b>${vn[c].icon}</b>${vn[c].name}</button>`).join("")}</div>`:`${n.length?`<div class="log">${n.slice(-3).map(([c,h,f])=>`<p class="${c?"m":""}">${Fm(h,f)}</p>`).join("")}</div>`:""}${jM()}${s&&!s[0]?vm(s[2]?Om:ii[s[1]][2],"rep"):""}<div class="tabs">${a.map((c,h)=>`<button data-c="${h}" class="${h===$u?"on":""}">${c[0]}</button>`).join("")}</div>${vm(a[$u][1])}`;r.innerHTML=(i?`<div class="hd"><img src="${zr(t.r.l)}" alt=""><div><h2>${Mn(t.r.n)}</h2>${t.r.pt?`<p class="sm">${za[t.r.pt]} ${Mn(t.r.pn||dc[t.r.pt])}</p>`:""}</div>${t.bot?"":'<button class="x" data-a="hide" aria-label="להסתיר את הממדון הזה">🙈</button>'}<button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="seg"><button data-seg="play" class="${Or==="play"?"on":""}">🎮 לשחק</button><button data-seg="say" class="${Or==="say"?"on":""}">💬 לדבר</button></div>`:'<div class="hd"><div><h2>להגיד לכולם</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div>')+`<div class="opts">${o}</div>`,Se.append(r);let l=Gt("#tx",r);l&&(l.value=Ya,l.oninput=()=>{Ya=l.value,Gt(".wn",r).textContent=""},l.onkeydown=c=>{c.key==="Enter"&&(c.preventDefault(),Vm())},e&&l.focus())}function Bn(){Ie=null,Rc++,Gt(".sheet",Se)?.remove(),Gt(".dock")?.style.removeProperty("display"),fe==="world"&&ot&&(ot.faceTo=null)}var ym;function Hi(i,t=4e3,e=""){Gt(".toast:not(.inv)",Se)?.remove();let n=document.createElement("div");return n.className="toast "+e,n.innerHTML=i,Se.append(n),t&&(clearTimeout(ym),ym=setTimeout(()=>n.remove(),t)),n}function QM(){let i={},t=new Set;return{set(e,n){let s=e.split("/"),r=i;for(let a of s.slice(0,-1))r=r[a]??(r[a]={});r[s.at(-1)]=n,setTimeout(()=>t.forEach(a=>a(i)))},on(e){return t.add(e),setTimeout(()=>e(i)),()=>t.delete(e)}}}function Hm(i){let t=ee;return{set:(e,n)=>t.set(`games/${i}/${e}`,n).catch(()=>{}),on:e=>t.val(`games/${i}`,e)}}function sd(i,t,e){if(ue||i!=="odd"&&t.length<2)return;let n=t.map(l=>l.id),s=t.every(l=>l.me||l.bot),r="g"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);Bn();let a={t:i,pl:n,nm:t.map(l=>l.r.n),fc:t.map(l=>l.r.l),st:s||e?"play":"wait",c:Date.now()};for(let l of t)l.bot&&(l.busy=1);if(s){let l=QM();if(Ic(r,l,a,t),!e){let c=t[1];ot.tg.copy(ot.pos),Math.hypot(c.pos.x-ot.pos.x,c.pos.z-ot.pos.z)>2.4&&c.tg.set(ot.pos.x+1.75,0,ot.pos.z)}for(let c in a)l.set(c,a[c]);return}let o=Hm(r);ee.set("games/"+r,a).then(()=>{}).catch(()=>{}),Ic(r,o,a,t);for(let l of t)!l.me&&!l.bot&&ee.set(`inv/${l.id}/${ve}`,{g:r,t:i,n:st.name,a:e?1:0}).catch(()=>{});if(!e){let l=t[1];Wm(`<div class="hd"><img src="${zr(l.r.l)}" alt=""><div><h2>מחכים לתשובה של ${Mn(l.r.n)}</h2><p class="sm">${vn[i].icon} ${vn[i].name}</p></div></div><button class="btn pale" data-a="cancel">ביטול</button>`),ue.to=setTimeout(()=>{ue&&ue.st==="wait"&&(Hi(`<p class="sm">${Mn(l.r.n)} עוד לא כאן. אפשר להזמין מישהו אחר.</p>`),Hs(!0))},25e3)}}function KM(i,t){if(!t||!t.g||!vn[t.t]||kr.has(i)){ee.remove(`inv/${ve}/${i}`);return}let e=Zt.get(i);ee.remove(`inv/${ve}/${i}`);let n=Hm(t.g);if(ue){n.set("st","busy");return}if(t.a){Bn(),Ic(t.g,n,null,[]);return}de.msg(),si(`${t.n} רוצה לשחק איתך ${vn[t.t].name}`),Gt(".inv")?.remove();let s=Hi(`${e?`<img src="${zr(e.r.l)}" alt="">`:""}<div><b>${Mn(e?e.r.n:t.n)}</b><br>${vn[t.t].icon} ${vn[t.t].name}?</div><button class="btn mint" data-y>כן!</button><button class="btn pale" data-n>לא</button>`,0,"inv"),r=()=>{clearTimeout(a),o(),s.remove()},a=setTimeout(r,24e3),o=n.on(l=>{(l===null||l&&(l.left||l.st==="no"))&&r()});Gt("[data-y]",s).onclick=()=>{r(),Bn();let l=Zt.get(i);l&&(ot.tg.set(l.pos.x+(ot.pos.x>=l.pos.x?1.75:-1.75),0,l.pos.z),Br(1)),n.set("st","play"),Ic(t.g,n,null,[])},Gt("[data-n]",s).onclick=()=>{r(),n.set("st","no")}}function Ic(i,t,e){ue={gid:i,store:t,g:0,sts:{},pl:e?e.pl:[],st:e?e.st:"",t0:Te},Xs({b:1,pad:0}),ot.r.b=1,ue.off=t.on(n=>t1(n))}function t1(i){let t=ue;if(!t)return;if(!i||!i.pl){t.seen&&Hs();return}t.seen=1,t.d=i;let e=t.st;if(t.st=i.st,t.pl=Object.values(i.pl),t.me=t.pl.indexOf(ve),t.me<0)return Hs();if(i.st==="no"||i.st==="busy")return Hi(`<p class="sm">${Mn(i.nm[1-t.me])} ${i.st==="busy"?"באמצע משחק אחר":"לא כרגע"}. אפשר לנסות שוב אחר כך.</p>`),Hs();if(i.st==="play"){if(!t.on){t.on=1,clearTimeout(t.to),ee&&t.pl.some(n=>n[0]==="u"&&n!==ve)&&ee.disc(`games/${t.gid}/left/${t.me}`,1);for(let n of t.pl){let s=Zt.get(n);s?.bot&&(s.busy=1,s.goal=null,s.follow=0)}e1(t),de.pop(),si(vn[i.t].name+". "+vn[i.t].how),t.names=Object.values(i.nm).map((n,s)=>s===t.me?"אני":n),t.fc=Object.values(i.fc).map(zr);for(let n of t.pl)if(n!==ve){let s=Zt.get(n)?.r.n;s&&!st.friends.includes(n[0]==="z"?"":s)&&n[0]!=="z"&&(st.friends.push(s),Un())}}Xm()}}function e1(i){let t=i.pl.length,e=Xe.find(n=>qa(ot,n));e&&(i.spot=e,i.pl.forEach((n,s)=>{let r=Zt.get(n);if(!(!r||!(r.me||r.bot)))if(t>2){let a=(s-(t-1)/2)*(t>3?.78:.95);r.tg.set(e.x+Math.sin(a)*1.9,0,e.z-Math.cos(a)*1.5+.5)}else r.tg.set(e.x+(s?.9:-.9),0,e.z)}),Br(1))}function n1(i){let t=i.d,e=i.g;return{me:i.me,kid:dn==="hadar",n:i.pl.length,g:e,seed:t.c%1e9+e*131,names:i.names.map(Mn),faces:i.fc,left:t.left||{},mv:n=>{let s={},r=t.mv?.[e+"_"+n];for(let a in r||{})r[a]!=null&&(s[a]=r[a]);return s},send:(n,s)=>i.store.set(`mv/${e}_${n}/${i.me}`,s),draw:()=>{ue===i&&Xm()}}}function Wm(i){Gt(".sheet",Se)?.remove(),Gt(".dock")?.style.setProperty("display","none");let t=document.createElement("div");return t.className="sheet play",t.innerHTML=i,Se.append(t),t}function Xm(){var m,v;let i=ue,t=i.d,e=vn[t.t];for(;t.again&&t.again[i.g]&&i.pl.every((M,S)=>t.again[i.g][S]);)i.g++,i.ov=0;let n=n1(i),s=(m=i.sts)[v=i.g]??(m[v]={}),r=i.pl.map((M,S)=>S).filter(M=>M!==i.me&&n.left[M]),a=e.view(n,s),o=a.over!==void 0,l=i.pl.length===2,c=r.length&&(l||i.pl.length-r.length<2),h=a.score,f=a.msg||"";if(o){let M=a.over,S=Array.isArray(M)?M.includes(i.me):M===i.me;if(f=M===-1?"תיקו! שניכם אלופים":Array.isArray(M)?S?"נשארת בפנים! ניצחון! 🎉":`הניצחון של ${M.map(A=>n.names[A]).join(" ושל ")}!`:S?"ניצחת! 🎉":`הניצחון של ${n.names[M]}!`,!i.ov){i.ov=1,S||M===-1?(de.win(),i1(),Pc("dance")):de.lose();for(let A of i.pl){let y=Zt.get(A);y&&y.bot&&y.mini.emote((Array.isArray(M)?M.includes(i.pl.indexOf(A)):M===i.pl.indexOf(A))?"dance":"sad")}si(f.replace("🎉",""))}}else c&&(f=`${n.names[r[0]]} כבר לא כאן. המשחק נגמר`);a.pop&&i.pk!==i.g+"."+s.seen&&(i.pk=i.g+"."+s.seen,de.pt(),Pc("jump"));let u=t.again?.[i.g]?.[i.me],d=`<div class="hd"><div><h2>${e.icon} ${e.group?`מ־${i.pl.length} יוצא 1`:e.name}</h2></div><button class="x" data-a="quit" aria-label="יציאה מהמשחק">✕</button></div>${l?`<div class="sc">${[i.me,1-i.me].map(M=>`<div class="${a.turn===M?"t":""}"><img src="${i.fc[M]}" alt=""><span>${n.names[M]}</span>${h?`<u>${h[M]}</u>`:""}</div>`).join("")}</div>`:""}<p class="msg">${f}</p>${a.html}${o||c?`<div class="endr">${c?"":u?'<p class="msg">מחכים לתשובה…</p>':'<button class="btn mint" data-a="again">עוד פעם!</button>'}<button class="btn pale" data-a="quit">לפגוש עוד ממדונים</button></div>`:""}`,g=Gt(".sheet.play",Se);if((!g||!i.sh)&&(g=Wm(""),i.sh=1),g._h!==d){let M=g.scrollTop;g._h=d,g.innerHTML=d,g.scrollTop=M}Vs("[data-v]",g).forEach(M=>M.onclick=()=>{de.tap(),Vs("[data-v]",g).forEach(S=>{S.onclick=null}),n.send(a.key,a.val?a.val(+M.dataset.v):+M.dataset.v)});let _=Gt("[data-fast]",g);_&&(_.onpointerdown=M=>{M.preventDefault(),_.onpointerdown=null,a.fast()}),a.bind?.(g);let p=i.pl.findIndex((M,S)=>M[0]==="u"&&!n.left[S])===i.me;!o&&p?i.pl.forEach((M,S)=>{let A=Zt.get(M);if(!A||!A.bot||i["b"+S])return;let y=e.bot(n,S);y&&(i["b"+S]=1,setTimeout(()=>{i["b"+S]=0,ue===i&&i.store.set(`mv/${i.g}_${y[0]}/${S}`,y[1])},(y[2]||700)+Math.random()*700))}):o&&p&&i.pl.forEach((M,S)=>{Zt.get(M)?.bot&&u&&!t.again[i.g][S]&&i.store.set(`again/${i.g}/${S}`,1)})}function Hs(i){let t=ue;if(t){ue=null,clearTimeout(t.to),t.off&&t.off();for(let e of Object.values(t.sts))clearTimeout(e.tm),clearTimeout(e.a),clearTimeout(e.z);for(let e of t.pl){let n=Zt.get(e);n&&(n.faceTo=null,n.bot&&(n.busy=0,n.nx=Te+1+Math.random()*3))}if(ee&&t.pl.some(e=>e[0]==="u"&&e!==ve)){let e=t.gid,n=t.d?.left||{};ee.undisc(`games/${e}/left/${t.me}`),t.pl.every((s,r)=>r===t.me||n[r]||s[0]==="z")||t.st==="no"||t.st==="busy"?ee.remove("games/"+e):t.me>=0&&t.me!=null?ee.set(`games/${e}/left/${t.me}`,1).catch(()=>{}):ee.remove("games/"+e)}if(fe==="world"){Xs({b:0,pad:0}),Bn();let e=Xe.find(n=>qa(ot,n));if(e){let n=-e.x,s=2.5-e.z,r=Math.hypot(n,s)||1;us(e.x+n/r*(e.r+1.1),e.z+s/r*(e.r+1.1))}}}}function Pc(i){ot.mini.emote(i),Xs({e:{i,k:Math.random().toString(36).slice(2,6)}})}function i1(){if(!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let i=0;i<46;i++){let t=document.createElement("i");t.className="conf",t.style.cssText=`left:${un/2}px;top:${Ge*.38}px;background:${je[i%11]}`,document.body.append(t);let e=Math.random()*6.3,n=120+Math.random()*260;t.animate([{transform:"none",opacity:1},{transform:`translate(${Math.cos(e)*n}px,${Math.sin(e)*n-120}px) rotate(${n}deg)`,opacity:1,offset:.45,easing:"ease-in"},{transform:`translate(${Math.cos(e)*n*1.25}px,${Ge*.7}px) rotate(${n*4}deg)`,opacity:0}],{duration:1500+Math.random()*700,easing:"ease-out"}).onfinish=()=>t.remove()}}var Mm=new ba,s1=new Rn(new L(0,1,0),0),Sm=new at;function qu(i,t){Sm.set(i/un*2-1,1-t/Ge*2),Mm.setFromCamera(Sm,yn);let e=new L;return Mm.ray.intersectPlane(s1,e)}function bm(i,t){let e=null,n=1e9;for(let s of Uc())for(let[r,a]of[[.35,.5],[1,.6],[1.5,.45]]){Fn.set(s.pos.x,s.pos.y+r+s.mini.in.position.y,s.pos.z);let o=yn.position.distanceTo(Fn);Fn.project(yn);let l=(Fn.x+1)/2*un,c=(1-Fn.y)/2*Ge,h=Math.max(a*Ge/(2*Math.tan(yn.fov*Math.PI/360)*o),24);Math.hypot(l-i,c-t)<h&&o-.5<n&&(n=o,e=s)}return e}var Za=Gt("#c"),cs=new Map,Xa=0;Za.addEventListener("pointerdown",i=>{if(document.activeElement?.blur?.(),Za.setPointerCapture?.(i.pointerId),cs.set(i.pointerId,[i.clientX,i.clientY]),cs.size===2){let[n,s]=[...cs.values()];Xa=Math.hypot(n[0]-s[0],n[1]-s[1]),Hn=null;return}if(fe==="home"){if(zs.length)return;if(bm(i.clientX,i.clientY))ot.mini.emote(["jump","wave","dance","spin"][Math.random()*4|0]),de.pop();else if(!Gt(".sheet",Se)){let n=qu(i.clientX,i.clientY);n&&n.x>-1.1&&n.x<2.7&&n.z>-1.9&&n.z<2.3&&ot.tg.set(n.x,0,n.z)}return}if(fe!=="world"||ue)return;let t=bm(i.clientX,i.clientY);if(t&&t!==ot)return id(t.id);if((Ie||Gt(".talk"))&&Bn(),t===ot){Pc("jump"),de.pop();return}Hn={x:i.clientX,y:i.clientY,t:Te};let e=qu(i.clientX,i.clientY);e&&us(e.x,e.z),setTimeout(()=>{Hn&&(Hn.move=1)},220)});Za.addEventListener("pointermove",i=>{if(cs.has(i.pointerId))if(cs.set(i.pointerId,[i.clientX,i.clientY]),cs.size===2){let[t,e]=[...cs.values()],n=Math.hypot(t[0]-e[0],t[1]-e[1]);Xa&&(Tt.zoom=Math.min(1.7,Math.max(.6,(Tt.zoom||1)*Xa/n))),Xa=n}else Hn&&(Hn.x=i.clientX,Hn.y=i.clientY)});for(let i of["pointerup","pointercancel"])Za.addEventListener(i,t=>{cs.delete(t.pointerId),Hn=null,Xa=0});Za.addEventListener("wheel",i=>{Tt.zoom=Math.min(1.7,Math.max(.6,(Tt.zoom||1)*(1+Math.sign(i.deltaY)*.08)))},{passive:!0});document.addEventListener("gesturestart",i=>i.preventDefault());Se.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.k!==void 0)return void Hu(e.k);if(e.tab)return Si=e.tab,de.tap(),Gt(".design").dataset.tab=Si,Vs(".design .tabs button").forEach(n=>n.classList.toggle("on",n===t)),t.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),ls();if(e.f!==void 0){let n=+e.i;de.tap(),e.f==="petc"?(st.pet.c=n,Va(),Un()):e.f==="phc"?(st.pet.hc=n,Va(),Un()):e.f==="rw"||e.f==="rf"?(st.room[e.f[1]]=n,dm(),Un()):(st.look[e.f]=n,e.f==="t"&&n&&[5,6].includes(n)&&st.look.h!==8&&(st.look.h=0),e.f==="r"&&n&&st.look.h&&![5,6,8].includes(st.look.h)&&(st.look.h=0),e.f==="h"&&n&&n!==8&&[5,6].includes(st.look.t)&&(st.look.t=0),fm(),/c$/.test(e.f)||ot.mini.emote("jump")),(!/c$/.test(e.f)||e.f==="c"||Si==="pet"||Er[Si])&&ls(1);return}if(e.ph!==void 0)return st.pet.h=+e.ph,st.pet.hc===void 0&&(st.pet.hc=11),Un(),Va(),de.pop(),ls(1);if(e.pet!==void 0)return st.pet.t=+e.pet,st.pet.w=1,Un(),Va(),de.pop(),ls(1);if(e.ri!==void 0)return st.room.i^=1<<+e.ri,Un(),dm(),de.pop(),ls(1);if(e.em)return de.pop(),Pc(e.em);if(e.t)return Gt(".toast",Se)?.remove(),id(e.t);if(e.s!==void 0){let n=Ie;return km(+e.s,n),n?Ie?Gs(n):0:(Bn(),Gm(+e.s))}if(e.c!==void 0)return $u=+e.c,de.tap(),Gs(Ie);if(e.seg)return Or=e.seg,de.tap(),Gs(Ie);if(e.g){let n=Zt.get(Ie);if(n){if(n.r.b||n.busy){Hi(`<p class="sm">${Mn(n.r.n)} באמצע משחק. עוד רגע אפשר לנסות שוב.</p>`);return}sd(e.g,[ot,n])}return}switch(e.a){case"snd":st.snd=st.snd?0:1,Un(),t.textContent=st.snd?"🔊":"🔇",st.snd||window.speechSynthesis?.cancel();break;case"enter":XM();break;case"design":de.tap(),Fr("b");break;case"pet":de.tap(),Fr("pet");break;case"room":de.tap(),Fr("room");break;case"dice":{let n=uc();st.look=n,fm(),ot.mini.emote("spin"),de.pop(),ls(1);break}case"petgo":st.pet.w=st.pet.w?0:1,Un(),de.tap(),ls(1);break;case"done":if(st.name=mc(Gt("#nm").value),!st.name){Gt(".field").classList.remove("bad"),t.offsetWidth,Gt(".field").classList.add("bad"),Gt("#nm").focus(),si("איך קוראים לך?");break}Un(),de.win(),Rc++,ot.mini.emote("dance"),ot.lb.firstChild.textContent=st.name,Ku();break;case"home":Nc();break;case"close":Ya="",Bn();break;case"send":Vm();break;case"sayall":de.tap(),Ie=null,Or="say",Gs(null);break;case"hide":{let n=Zt.get(Ie);n&&(kr.add(n.id),Hi('<p class="sm">הממדון הזה מוסתר אצלך עד היציאה מהממד.</p>')),Bn();break}case"cancel":case"quit":Hs(!0);break;case"again":ue&&(de.tap(),ue.store.set(`again/${ue.g}/${ue.me}`,1));break}});if(window.visualViewport){let i=()=>{let t=visualViewport,e=Math.max(0,innerHeight-t.height-t.offsetTop),n=e>90;Se.style.bottom=n?e+"px":"",Se.style.top=n?t.offsetTop+"px":"",document.body.classList.toggle("kb",n)};visualViewport.addEventListener("resize",i),visualViewport.addEventListener("scroll",i)}document.addEventListener("visibilitychange",()=>{if(Vu=performance.now(),!document.hidden&&fe==="world")for(let i of Zt.values())i.bot||i.pos.set(i.tg.x,i.pos.y,i.tg.z)});window.__M={PADS:Xe,get s(){return{mode:fe,practice:On,ents:Zt,me:ot,play:ue,talk:Ie,C:Tt,slow:bc,info:wi.info.render,hidden:kr}},begin:sd,openTalk:id,go:us,startWorld:ed,startNet:Pm,ST:st,goHome:Nc,cam:yn};requestAnimationFrame(Em);!Wn&&!Ja?(Dc(),si(dn==="h3"?"מה הקוד?":"מה הקוד של הגן?")):(Qu(!st.name),st.name||si("בואו נעצב ממדון!"));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
