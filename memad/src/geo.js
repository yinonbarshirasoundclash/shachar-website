// ערכת בנייה: מחברת הרבה צורות צבעוניות לגוף תלת-ממדי אחד (ציור אחד לכרטיס המסך)
import * as T from 'three';
const _c=new T.Color(),_m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_p=new T.Vector3(),_s=new T.Vector3();
// צבע יכול לכלול סיומת: !1 מנצנץ, !2 קשת, !3 קשת מנצנצת, !4 קשת פסטל מנצנצת, !5 זוהר
export const mix=(a,b,t)=>{const [x,g]=String(a).split('!');return '#'+new T.Color(x).lerp(new T.Color(String(b).split('!')[0]),t).getHexString()+(g?'!'+g:'')};
export const GT={value:0};
export class Kit{
  constructor(){this.g=[]}
  // at:[x,y,z] rot:[x,y,z] sc:number|[x,y,z] ; col: hex | (x,y,z)=>hex
  add(geom,col,at=[0,0,0],rot=[0,0,0],sc=1){
    _e.set(rot[0],rot[1],rot[2]);_q.setFromEuler(_e);_p.set(...at);
    Array.isArray(sc)?_s.set(...sc):_s.set(sc,sc,sc);
    _m.compose(_p,_q,_s);return this.addM(geom,col,_m)}
  addM(geom,col,m){this.g.push([geom,col,m.clone()]);return this}
  kit(k,at=[0,0,0],rot=[0,0,0],sc=1){
    _e.set(rot[0],rot[1],rot[2]);const q=new T.Quaternion().setFromEuler(_e);
    const M=new T.Matrix4().compose(new T.Vector3(...at),q,Array.isArray(sc)?new T.Vector3(...sc):new T.Vector3(sc,sc,sc));
    for(const [g,c,m] of k.g)this.g.push([g,c,new T.Matrix4().multiplyMatrices(M,m)]);return this}
  build(){
    let nv=0,ni=0;for(const [g] of this.g){nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),L=new Float32Array(nv),I=new Uint32Array(ni);
    let v=0,i=0;const a=new T.Vector3(),nm=new T.Matrix3();
    for(const [g,col,m] of this.g){
      const p=g.attributes.position,n=g.attributes.normal;nm.getNormalMatrix(m);const fn=typeof col==='function';let lv=0;const sc=q=>{const [x,l]=String(q).split('!');_c.set(x);lv=+l||0};if(!fn)sc(col);
      const flip=m.determinant()<0;
      for(let k=0;k<p.count;k++){const o=(v+k)*3;
        a.fromBufferAttribute(p,k).applyMatrix4(m);P[o]=a.x;P[o+1]=a.y;P[o+2]=a.z;
        if(fn)sc(col(a.x,a.y,a.z));L[v+k]=lv;
        a.fromBufferAttribute(n,k).applyMatrix3(nm).normalize();N[o]=a.x;N[o+1]=a.y;N[o+2]=a.z;
        C[o]=_c.r;C[o+1]=_c.g;C[o+2]=_c.b}
      const c=g.index?g.index.count:p.count;
      for(let k=0;k<c;k++){const kk=flip?(k-k%3)+[0,2,1][k%3]:k;I[i+k]=v+(g.index?g.index.getX(kk):kk)}
      v+=p.count;i+=c}
    const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(P,3));o.setAttribute('normal',new T.BufferAttribute(N,3));o.setAttribute('color',new T.BufferAttribute(C,3));o.setAttribute('aGl',new T.BufferAttribute(L,1));o.setIndex(new T.BufferAttribute(I,1));return o}
}
// צורות בסיס משותפות
export const G={
  s:new T.SphereGeometry(1,20,14), sl:new T.SphereGeometry(1,10,8), ico:new T.IcosahedronGeometry(1,1),
  half:new T.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),
  b:new T.BoxGeometry(1,1,1), c:new T.CylinderGeometry(1,1,1,20), c6:new T.CylinderGeometry(1,1,1,6), k:new T.ConeGeometry(1,1,16), k4:new T.ConeGeometry(1,1,4),
  tap:new T.CylinderGeometry(.7,1,1,20), t:new T.TorusGeometry(1,.16,10,32), tt:new T.TorusGeometry(1,.07,8,40), sq:new T.TorusGeometry(1.15,.15,8,4).rotateZ(Math.PI/4), arcT:new T.TorusGeometry(1,.08,8,24,Math.PI), arc:new T.TorusGeometry(1,.2,8,18,Math.PI), oct:new T.OctahedronGeometry(1,0), d:new T.CircleGeometry(1,24)
};
const ext=(pts,d=.3,b=.08)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,steps:1});g.translate(0,0,-d/2);return g};
const star=(n=5,r=.45)=>{const a=[];for(let i=0;i<n*2;i++){const t=i*Math.PI/n,q=i%2?r:1;a.push([Math.sin(t)*q,Math.cos(t)*q])}return a};
G.star=ext(star());
const heart=()=>{const a=[];for(let i=0;i<32;i++){const t=i/32*Math.PI*2;a.push([Math.pow(Math.sin(t),3),(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16])}return a.reverse()};
G.heart=ext(heart());
// קופסה מעוגלת
export function rbox(w,h,d,r=.08){const s=new T.Shape(),x=w/2-r,y=h/2-r;s.absarc(x,y,r,0,Math.PI/2);s.absarc(-x,y,r,Math.PI/2,Math.PI);s.absarc(-x,-y,r,Math.PI,Math.PI*1.5);s.absarc(x,-y,r,Math.PI*1.5,Math.PI*2);
  const b=Math.min(r,d/2-.001)*.8;const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:0.001,bevelThickness:b,bevelSegments:3,curveSegments:5});g.translate(0,0,-(d-2*b)/2);return g}
export const MAT=new T.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:0});
// נצנצים וקשת: מחושבים בכרטיס המסך, בלי להוסיף ציורים
MAT.onBeforeCompile=sh=>{sh.uniforms.gT=GT;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aGl;varying float vGl;varying vec3 vOp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvGl=aGl;vOp=position;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform float gT;varying float vGl;varying vec3 vOp;
vec3 rbw(float h){return clamp(abs(fract(h+vec3(0.,.6667,.3333))*6.-3.)-1.,0.,1.);}`).replace('#include <color_fragment>',`#include <color_fragment>
if(vGl>1.5&&vGl<4.5){vec3 r=rbw(vOp.y*.8+vOp.x*.25+gT*.1);r=mix(vec3(1.),r*r,vGl>3.5?.5:.88);diffuseColor.rgb*=r;}`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
if(vGl>.5&&vGl<4.5&&(vGl<1.5||vGl>2.5)){vec3 q=vOp*24.;vec3 ce=floor(q);float h=fract(sin(dot(ce,vec3(12.9898,78.233,37.719)))*43758.5453);float tw=max(0.,sin(gT*(2.+h*4.)+h*40.));totalEmissiveRadiance+=vec3(1.,.96,.82)*step(.66,h)*smoothstep(.5,.12,length(fract(q)-.5))*tw*1.5;totalEmissiveRadiance+=diffuseColor.rgb*.12;}`).replace('#include <opaque_fragment>',`if(vGl>4.5)outgoingLight=diffuseColor.rgb;
#include <opaque_fragment>`)};
export const GLOW=new T.MeshBasicMaterial({vertexColors:true});
export function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
