// הסצנות: החדר של כל ילד, ושני הממדים
import * as T from 'three';
import {Kit,G,MAT,GLOW,rbox,rng} from './geo.js';
const mix=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
export const R=23; // רדיוס האי
export const PADS=[{id:3,n:3,g:'odd',x:-9.5,z:3.5,r:2.5},{id:4,n:4,g:'odd',x:9.5,z:3.5,r:2.9}];
// שש נקודות משחק לזוג
const SP=[[-4.6,8.4],[4.6,8.4],[-11.6,10.4],[11.6,10.4],[-6,14.4],[6,14.4]];
export function setSpots(gs){if(PADS.length===2)gs.forEach((g,i)=>PADS.push({id:11+i,n:2,g,x:SP[i][0],z:SP[i][1],r:1.75}))}
function spots(K,GK,id){const C=id==='h3'?['#4ee6cf','#ffd34d','#ff8fd0','#8fb0ff','#ff9a5c','#a5f07a']:['#ff7b6b','#4aa8e8','#ef6fa5','#5fb35a','#ffb13d','#9b7bff'];PADS.filter(p=>p.n===2).forEach((p,i)=>{const c=C[i%6],d=id==='h3'?'#3b2a80':'#fffbe8';
  K.add(G.c,c,[p.x,.05,p.z],[0,0,0],[p.r,.1,p.r]).add(G.c,d,[p.x,.07,p.z],[0,0,0],[p.r*.86,.1,p.r*.86]);(id==='h3'?GK:K).add(G.tt,c,[p.x,.13,p.z],[Math.PI/2,0,0],[p.r*.6,p.r*.6,.6]);for(const s of [1,-1])(id==='h3'?GK:K).add(G.d,c,[p.x+s*.85,.135,p.z],[-Math.PI/2,0,0],.42);
  for(const s of [1,-1])K.add(G.c,mix(c,'#000000',.2),[p.x+s*.95,.85,p.z-p.r-.1],[0,0,0],[.07,1.7,.07]).add(G.s,'#ffd34d',[p.x+s*.95,1.75,p.z-p.r-.1],[0,0,0],.14);K.add(rbox(2.1,.62,.14,.16),c,[p.x,1.38,p.z-p.r-.1])})}
export const TRAMPS=[{x:-8,z:-6.5,r:1.5},{x:8,z:-6.5,r:1.5}];
export const PORTAL={x:0,z:-15.2};
// גובה הקרקע: במה עם מדרגות שיורדות מהשער
export function ground(x,z){if(Math.abs(x)<2&&z<-10.4&&z>-17){return z<-13?1.5:Math.ceil((-10.4-z)/.52)*.3}return 0}
const OBST={h3:[[0,1,1.75]],hadar:[[0,1,1.65]]};
function skyTex(stops){const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);stops.forEach(([p,k])=>g.addColorStop(p,k));x.fillStyle=g;x.fillRect(0,0,4,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function swirl(cols){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const g=x.createRadialGradient(128,128,4,128,128,128);g.addColorStop(0,'#fff');g.addColorStop(.3,cols[0]);g.addColorStop(1,cols[1]);x.fillStyle=g;x.fillRect(0,0,256,256);x.translate(128,128);x.lineCap='round';for(let a=0;a<5;a++){x.rotate(Math.PI*2/5);x.beginPath();for(let r=6;r<128;r+=3){const t=r*.03;x.lineTo(Math.cos(t)*r,Math.sin(t)*r)}x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=9;x.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
export function makePortal(th){const g=new T.Group(),K=new Kit();
  K.add(G.t,th.ring,[0,1.75,0],[0,0,0],[1.5,1.7,1.3]);for(let i=0;i<10;i++){const a=i/10*6.283;K.add(th.id==='hadar'?G.s:G.oct,th.gems[i%th.gems.length],[Math.sin(a)*1.5,1.75+Math.cos(a)*1.7,.1],[0,0,a],th.id==='hadar'?.21:[.16,.26,.16])}
  const m=new T.Mesh(K.build(),MAT);m.castShadow=true;const d=new T.Mesh(new T.CircleGeometry(1.42,40),new T.MeshBasicMaterial({map:swirl(th.swirl),side:T.DoubleSide}));d.position.y=1.75;d.scale.y=1.13;g.add(m,d);g.userData.spin=d;return g}
export const TH={
  h3:{id:'h3',ring:'#6b56ff',gems:['#5ef2d6','#ff7ac2','#ffd34d'],swirl:['#7df5e3','#5a2bd6'],sky:[[0,'#120a3a'],[.45,'#3b1f86'],[.75,'#b04fb0'],[1,'#ff9e8a']],fog:'#7a3fa3',hemi:['#cfc4ff','#54308a',1.75],sun:['#ffe3c4',2.3],wall:'#8f7bff',stairs:'#7d69e8'},
  hadar:{id:'hadar',ring:'#ff9a2e',gems:['#ffd23e','#ff7b2e','#8fd14f'],swirl:['#fff0a0','#ff8a1e'],sky:[[0,'#4fb7f5'],[.55,'#a9e2fb'],[1,'#fff3cf']],fog:'#cdeefb',hemi:['#ffffff','#9bc76a',1.9],sun:['#fff0cf',2.5],wall:'#ffc46b',stairs:'#f0b873'}
};
function lights(sc,th,span){const h=new T.HemisphereLight(th.hemi[0],th.hemi[1],th.hemi[2]);const s=new T.DirectionalLight(th.sun[0],th.sun[1]);s.position.set(7,14,8);s.castShadow=true;s.shadow.mapSize.set(1024,1024);const c=s.shadow.camera;c.left=c.bottom=-span;c.right=c.top=span;c.near=1;c.far=44;s.shadow.bias=-.0012;s.shadow.normalBias=.03;sc.add(h,s,s.target);sc.userData.sun=s}
function island(K,top,edge,rock,r){
  const g=new T.CircleGeometry(r,72,0,Math.PI*2);K.add(g,top,[0,0,0],[-Math.PI/2,0,0]);
  const n=72,P=[],I=[],lv=[[r,0],[r+.35,-.35],[r,-1],[r*.86,-3],[r*.55,-7],[r*.2,-11],[0,-12.5]],q=rng(5),J=[];for(let i=0;i<n;i++)J.push(.9+q()*.2);
  lv.forEach(([x,y],k)=>{for(let i=0;i<n;i++){const a=i/n*6.2832,j=k>2?J[(i*(k+3))%n]:1;P.push(Math.sin(a)*x*j,y*(k>2?J[(i*k)%n]:1),Math.cos(a)*x*j)}});
  for(let k=0;k<lv.length-1;k++)for(let i=0;i<n;i++){const a=k*n+i,b=k*n+(i+1)%n;I.push(a,a+n,b,b,a+n,b+n)}
  const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(P,3));e.setIndex(I);e.computeVertexNormals();K.add(e,(x,y)=>y>-1.2?edge:mix(rock,'#000000',Math.min(-y/26,.45)))}
function stairs(K,c,c2){for(let i=0;i<5;i++)K.add(rbox(4,.3,.54,.05),i%2?c2:c,[0,.15+i*.3,-10.66-i*.52]);for(let i=1;i<5;i++)K.add(G.b,mix(c,'#000000',.15),[0,(i*.3)/2,-10.66-i*.52],[0,0,0],[3.9,i*.3,.5]);K.add(rbox(4.6,1.5,4.2,.1),c,[0,.749,-15.1]);for(const s of [1,-1]){K.add(G.c,c2,[s*2.1,.9,-10.5],[0,0,0],[.13,1.8,.13]).add(G.s,'#ffd34d',[s*2.1,1.9,-10.5],[0,0,0],.2).add(G.c,c2,[s*2.1,2.1,-13.1],[0,0,0],[.13,1.6,.13]).add(G.s,'#ffd34d',[s*2.1,3,-13.1],[0,0,0],.2).add(G.c,c2,[s*2.1,2.15,-11.8],[.5,0,0],[.07,.07,.07]);const L=Math.hypot(2.6,1.1);K.add(G.c,c2,[s*2.1,2.2,-11.8],[-(Math.PI/2-Math.atan2(1.1,2.6)),0,0],[.07,L,.07])}}
const digit=(K,n,col,x,z,y=.06,s=1)=>{const D={3:[[-.35,.8,.35,.8],[.35,.8,.35,0],[-.15,0,.35,0],[.35,0,.35,-.8],[-.35,-.8,.35,-.8]],4:[[-.4,.8,-.4,0],[-.4,0,.4,0],[.4,.8,.4,-.8]]}[n];for(const [a,b,c,d] of D){const L=Math.hypot(c-a,d-b);K.add(rbox(.22,L+.22,.1,.09),col,[x+(a+c)/2*s,y,z-(b+d)/2*s],[-Math.PI/2,0,-Math.atan2(c-a,d-b)],s)}};

function hadar(K,GK,mov,q){
  const g1='#8fd46a',g2='#7cc65c',sand='#f6dfa4';
  island(K,g1,'#6fbb51','#b98552',R);
  for(let i=0;i<26;i++){const a=q()*6.3,d=4+q()*17;K.add(G.d,q()<.5?g2:'#9bdc76',[Math.sin(a)*d,.006+i*.0003,Math.cos(a)*d],[-Math.PI/2,0,q()*6],[1.4+q()*2.4,1+q()*1.7,1])}
  K.add(new T.RingGeometry(4.2,5.7,60),sand,[0,.02,1],[-Math.PI/2,0,0]);K.add(G.b,sand,[0,.001,-7.4],[0,0,0],[2.6,.045,6.4]);
  for(const s of [1,-1])K.add(G.b,sand,[s*6.6,.001,2.3],[0,-s*.18,0],[3.4,.042,1.5]);
  const Q=new Kit();
  // מזרקת מיץ בחצי תפוז ענק
  Q.add(G.half,'#ff9326',[0,1.7,1],[Math.PI,0,0],[2.25,1.75,2.25]).add(G.c,'#fff1cf',[0,1.69,1],[0,0,0],[2.25,.07,2.25]).add(G.c,'#ffb13d',[0,1.72,1],[0,0,0],[2,.08,2]);
  for(let i=0;i<9;i++){const a=i/9*6.283;Q.add(G.s,'#ffc65c',[Math.sin(a)*1.22,1.74,1+Math.cos(a)*1.22],[0,a,0],[.34,.07,.72])}
  Q.add(G.c,'#ff5d73',[.75,2.9,.7],[0,0,-.28],[.13,3.1,.13]);for(let i=0;i<5;i++)Q.add(G.c,'#ffffff',[.75-.0+(-1.1+i*.55)*.28,2.9+(-1.1+i*.55),.7],[0,0,-.28],[.137,.2,.137]);Q.add(G.c,'#ff5d73',[1.45,4.45,.7],[0,0,-1.3],[.13,.8,.13]);
  const mid=new T.Mesh(new Kit().kit(Q,[0,0,.3],[0,0,0],.7).build(),MAT);mid.castShadow=mid.receiveShadow=true;mid.userData.mid=1;
  // פלחי הדר: מעגלי המשחק
  for(const p of PADS.filter(p=>p.n>2)){const c=p.id===3?['#ff9326','#fff1cf','#ffb547']:['#f2cf1d','#fffbe0','#ffe867'];K.add(G.c,c[0],[p.x,.05,p.z],[0,0,0],[p.r,.1,p.r]).add(G.c,c[1],[p.x,.06,p.z],[0,0,0],[p.r*.93,.1,p.r*.93]);for(let i=0;i<10;i++){const a=i/10*6.283;const s=new T.CylinderGeometry(1,1,1,8,1,false,-.27,.54);K.add(s,c[2],[p.x+Math.sin(a)*.18,.075,p.z+Math.cos(a)*.18],[0,a,0],[p.r*.78,.1,p.r*.78])}digit(K,p.id,'#3c7a3a',p.x,p.z,.17,1.15)}
  for(const t of TRAMPS){K.add(G.t,'#3aa7e8',[t.x,.3,t.z],[Math.PI/2,0,0],[t.r,t.r,1.1]).add(G.c,'#2b3a67',[t.x,.28,t.z],[0,0,0],[t.r*.97,.08,t.r*.97]).add(G.d,'#ffffff',[t.x,.33,t.z],[-Math.PI/2,0,0],.5);for(let i=0;i<6;i++){const a=i/6*6.28;K.add(G.c,'#ffffff',[t.x+Math.sin(a)*t.r,.13,t.z+Math.cos(a)*t.r],[0,0,0],[.07,.28,.07])}}
  // עצי הדר
  const tree=(x,z,s,fr)=>{const T0=new Kit();T0.add(G.tap,'#9a6a3e',[0,.9,0],[0,0,0],[.24,1.9,.24]);const gs=['#3f9d4a','#4fb257','#38913f'];[[0,2.6,0,1.25],[.75,2.2,.3,.85],[-.75,2.25,.2,.9],[.1,2.2,.8,.8],[0,3.35,-.05,.8]].forEach(([a,b,c,r],i)=>T0.add(G.ico,gs[i%3],[a,b,c],[i,i*2,0],r));for(let i=0;i<9;i++){const a=i*2.4,h=1.9+((i*7)%10)/7;T0.add(G.sl,fr,[Math.sin(a)*1.62*(1-(h-1.9)*.26),h,Math.cos(a)*1.45*(1-(h-1.9)*.26)+.15],[0,0,0],.19)}K.kit(T0,[x,0,z],[0,q()*6,0],s)};
  const fr=['#ff8c1a','#ffe23b','#ff8c1a','#b8e04a'];let k=0;
  for(let a=-2.25;a<=2.25;a+=.3){const an=Math.PI+a;if(Math.abs(a)<.22)continue;const d=20.6+q()*1.2;tree(Math.sin(an)*d,Math.cos(an)*d,1+q()*.35,fr[k++%4])}
  for(const [x,z] of [[-15,-3],[15,-3],[-5.5,-12.5],[5.5,-12.5]]){tree(x,z,1,fr[k++%4]);OBST.hadar.push([x,z,.7])}
  for(let a=-.9;a<=.9;a+=.16){const d=21.6;K.add(G.ico,q()<.5?'#4fb257':'#3f9d4a',[Math.sin(a)*d,.25,Math.cos(a)*d],[a,a,0],[.9,.6,.8]);K.add(G.sl,fr[k++%4],[Math.sin(a)*(d-.6),.55,Math.cos(a)*(d-.6)],[0,0,0],.14)}
  // בתים
  [[-15.5,-10.5,'#ffe2b8','#ff7d5c'],[15.5,-10.5,'#d9f0ff','#4aa8e8'],[-18,3,'#ffe0ec','#ef6fa5'],[18,3,'#e9f7d2','#5fb35a']].forEach(([x,z,w,r])=>{const H=new Kit();H.add(rbox(3,2.3,2.6,.18),w,[0,1.15,0]).add(G.k4,r,[0,3,0],[0,Math.PI/4,0],[2.6,1.7,2.4]).add(rbox(.8,1.35,.1,.3),mix(r,'#000000',.25),[0,.68,1.31]).add(G.sl,'#ffd34d',[.25,.7,1.4],[0,0,0],.06);for(const s of [1,-1])H.add(G.c,'#ffffff',[s*.95,1.4,1.3],[Math.PI/2,0,0],[.36,.06,.36]).add(G.c,'#8fdcff',[s*.95,1.4,1.32],[Math.PI/2,0,0],[.27,.06,.27]);H.add(G.b,mix(r,'#ffffff',.3),[.9,3.2,-.3],[0,0,0],[.4,1.2,.4]);K.kit(H,[x,0,z],[0,Math.atan2(-x,2-z),0],1.15);OBST.hadar.push([x,z,2.1])});
  // פיקניק וארגזים
  const PX=0,PZ=12.2;K.add(G.b,'#ffffff',[PX,.03,PZ],[0,.3,0],[3.4,.05,2.6]);for(let i=0;i<4;i++)for(let j=0;j<3;j++)if((i+j)%2){const x=-1.27+i*.85,z=-.87+j*.87,c=Math.cos(.3),s=Math.sin(.3);K.add(G.b,'#ff7b7b',[PX+x*c+z*s,.045,PZ-x*s+z*c],[0,.3,0],[.85,.05,.87])}
  K.add(G.half,'#e8546a',[PX-.5,.07,PZ-.2],[0,0,0],[.55,.4,.38]).add(G.s,'#ffb13d',[PX+.6,.25,PZ+.3],[0,0,0],.2).add(G.s,'#ffe23b',[PX+1,.22,PZ-.1],[0,0,.4],[.24,.17,.17]);
  for(const [x,z,r] of [[-1,17.6,.3],[1,17.9,-.4]]){K.add(rbox(1.1,.6,.8,.05),'#c98b4f',[x,.32,z],[0,r,0]);for(let i=0;i<7;i++)K.add(G.sl,fr[i%2],[x-.33+(i%4)*.22,.66+(i>3?.13:0),z-.16+(i%3)*.16],[0,0,0],.16);OBST.hadar.push([x,z,.75])}
  // פרחים
  for(let i=0;i<70;i++){const a=q()*6.3,d=6.5+q()*14,x=Math.sin(a)*d,z=Math.cos(a)*d;if(Math.abs(x)<2.4&&z<-8||PADS.some(p=>Math.hypot(x-p.x,z-p.z)<p.r+.3)||TRAMPS.some(p=>Math.hypot(x-p.x,z-p.z)<2))continue;const c=['#ffffff','#ff8fc0','#ffe14a','#b690ff'][i%4];K.add(G.c6,'#4fa64a',[x,.11,z],[0,0,0],[.02,.22,.02]);for(let j=0;j<5;j++){const b=j/5*6.28;K.add(G.sl,c,[x+Math.sin(b)*.09,.24,z+Math.cos(b)*.09],[0,0,0],[.065,.035,.065])}K.add(G.sl,'#ffb13d',[x,.26,z],[0,0,0],.045)}
  // קשת וגבעות רחוקות
  ['#ff7b7b','#ffb35c','#ffe56b','#8fdc7a','#74c6ff','#b690ff'].forEach((c,i)=>GK.add(new T.TorusGeometry(30-i*1.1,.56,6,60,Math.PI),c,[4,-8,-42]));
  const C=new Kit();for(let i=0;i<11;i++){const a=q()*6.3,d=30+q()*16,x=Math.sin(a)*d,z=-Math.abs(Math.cos(a)*d)-4,y=5+q()*9;for(let j=0;j<4;j++)C.add(G.sl,'#ffffff',[x+(j-1.5)*1.7,y+(j%2)*.7,z],[0,0,0],[1.9,1.15,1.2])}
  const cl=new T.Mesh(C.build(),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.93,fog:false}));mov.push(t=>{cl.position.x=Math.sin(t*.05)*4});
  const drops=[];for(let i=0;i<14;i++){const m=new T.Mesh(G.sl,DROP);m.userData.p=i/14;drops.push(m)}mov.push(t=>{for(const m of drops){const p=(m.userData.p+t*.42)%1,a=m.userData.p*44;m.position.set(Math.sin(a)*p*1.15,1.3+Math.sin(p*Math.PI)*1.5-p*.1,1+Math.cos(a)*p*1.15);m.scale.setScalar(.12*(1-p*.5))}});
  // פרפרים
  const bf=[];for(let i=0;i<7;i++){const gr=new T.Group();const mat=new T.MeshBasicMaterial({color:['#ff8fc0','#ffe14a','#8fd0ff','#c9a2ff'][i%4],side:T.DoubleSide});const w1=new T.Mesh(WING,mat),w2=new T.Mesh(WING,mat);w2.rotation.y=Math.PI;gr.add(w1,w2);gr.userData={a:i*1.7,r:4+i*1.9,w1,w2};bf.push(gr)}
  mov.push(t=>{for(const b of bf){const u=b.userData,k=t*.25+u.a;b.position.set(Math.sin(k)*u.r,1.3+Math.sin(t*1.3+u.a)*.5,Math.cos(k*1.3)*u.r+1);b.rotation.y=k;const f=Math.sin(t*14+u.a)*.9;u.w1.rotation.z=f;u.w2.rotation.z=f}});
  drops.forEach(m=>m.userData.mid=1);return[mid,cl,...drops,...bf]}
const DROP=new T.MeshStandardMaterial({color:'#ffb02e',roughness:.2,emissive:'#ff8a00',emissiveIntensity:.35});
const WING=new T.CircleGeometry(.16,10);WING.rotateX(-Math.PI/2);WING.translate(.15,0,0);

function h3(K,GK,mov,q){
  island(K,'#6a51c9','#8b6cf0','#5a3a8f',R);
  for(let i=0;i<30;i++){const a=q()*6.3,d=3+q()*18;K.add(G.d,q()<.5?'#614ac0':'#7760d8',[Math.sin(a)*d,.006+i*.0003,Math.cos(a)*d],[-Math.PI/2,0,q()*6],[1.2+q()*2.2,1+q()*1.8,1])}
  // אריחי שביל משושים
  const hex=(x,z,r,c)=>K.add(G.c6,c,[x,.03,z],[0,q()*.3,0],[r,.07,r]);for(let i=0;i<30;i++){const a=i/30*6.283;hex(Math.sin(a)*5,1+Math.cos(a)*5,.5,i%2?'#a996ff':'#9480f5')}for(let i=0;i<6;i++){hex(.5,-5-i*.92,.5,'#a996ff');hex(-.5,-5.4-i*.92,.5,'#9480f5')}for(const s of [1,-1])for(let i=0;i<3;i++)hex(s*(5.9+i*.0+i*.4),2+i*.5,.42,'#a996ff');
  // גביש מרכזי
  const Q=new Kit();
  Q.add(G.tap,'#4a358f',[0,.35,1],[0,0,0],[2.5,.7,2.5]).add(G.tap,'#7b62e0',[0,.85,1],[0,0,0],[1.8,.35,1.8]);
  const cry=(X,x,y,z,h,w,c,rx=0,rz=0)=>{X.add(new T.CylinderGeometry(w*.9,w,h*.7,6),(a,b)=>mix(c,'#ffffff',Math.min(Math.max((b-y)/h,0),1)*.45),[x,y+h*.35,z],[rx,0,rz]);const v=new T.Vector3(0,h*.35+h*.15,0).applyEuler(new T.Euler(rx,0,rz));X.add(new T.ConeGeometry(w*.9,h*.3,6),mix(c,'#ffffff',.5),[x+v.x,y+h*.35+v.y,z+v.z],[rx,0,rz])};
  cry(Q,0,1,1,3.4,.7,'#4ee6cf');cry(Q,.8,.9,1.3,1.9,.42,'#ff7ac2',.15,-.35);cry(Q,-.8,.9,1.2,2.1,.42,'#8fb0ff',.1,.35);cry(Q,.1,.9,1.9,1.5,.34,'#ffd34d',.45,0);
  const mid=new T.Mesh(new Kit().kit(Q,[0,0,.3],[0,0,0],.7).build(),MAT);mid.castShadow=mid.receiveShadow=true;mid.userData.mid=1;
  const ring=new T.Mesh(G.tt,new T.MeshBasicMaterial({color:'#9ffcec'})),ring2=new T.Mesh(G.tt,new T.MeshBasicMaterial({color:'#ffb3e0'}));ring.scale.set(1,1,.5);ring2.scale.set(1.25,1.25,.5);for(const r of [ring,ring2])r.position.set(0,2.5,1);mov.push(t=>{ring.rotation.set(1.3+Math.sin(t*.6)*.25,t*.5,0);ring2.rotation.set(1.7+Math.cos(t*.5)*.3,-t*.4,.3)});
  for(const p of PADS.filter(p=>p.n>2)){const c=p.id===3?'#4ee6cf':'#ff8fd0';K.add(G.c,'#3b2a80',[p.x,.05,p.z],[0,0,0],[p.r,.1,p.r]).add(G.c,'#4c38a0',[p.x,.07,p.z],[0,0,0],[p.r*.86,.1,p.r*.86]);GK.add(G.tt,c,[p.x,.13,p.z],[Math.PI/2,0,0],[p.r*.95,p.r*.95,1]);for(let i=0;i<p.id;i++){const a=i/p.id*6.283+Math.PI/p.id;GK.add(G.d,c,[p.x+Math.sin(a)*p.r*.66,.125,p.z+Math.cos(a)*p.r*.66],[-Math.PI/2,0,0],.28)}digit(GK,p.id,c,p.x,p.z,.14,.9)}
  for(const t of TRAMPS){K.add(G.t,'#ffd34d',[t.x,.28,t.z],[Math.PI/2,0,0],[t.r,t.r,1.1]).add(G.c,'#2a1c66',[t.x,.25,t.z],[0,0,0],[t.r*.97,.08,t.r*.97]);GK.add(G.tt,'#ffe89a',[t.x,.31,t.z],[Math.PI/2,0,0],.9).add(G.star,'#ffe89a',[t.x,.31,t.z],[-Math.PI/2,0,0],[.42,.42,.1]);for(let i=0;i<6;i++){const a=i/6*6.28;K.add(G.c,'#8b6cf0',[t.x+Math.sin(a)*t.r,.12,t.z+Math.cos(a)*t.r],[0,0,0],[.08,.26,.08])}}
  // פטריות זוהרות וגבישים מסביב
  const mush=(x,z,s,c)=>{K.add(G.tap,'#e9defc',[x,.7*s,z],[0,0,0],[.2*s,1.4*s,.2*s]).add(G.half,c,[x,1.3*s,z],[0,0,0],[.95*s,.75*s,.95*s]).add(G.c,mix(c,'#ffffff',.6),[x,1.3*s,z],[0,0,0],[.93*s,.05*s,.93*s]);for(let i=0;i<6;i++){const a=i*1.05+.3;GK.add(G.sl,'#fff3c4',[x+Math.sin(a)*.62*s,1.78*s,z+Math.cos(a)*.62*s],[0,0,0],.11*s)}GK.add(G.sl,'#fff3c4',[x,2.04*s,z],[0,0,0],.15*s)};
  const MC=['#ff6fae','#4aa8ff','#ff9a5c','#3ecfb0'];let k=0;
  for(let a=-2.25;a<=2.25;a+=.27){const an=Math.PI+a;if(Math.abs(a)<.2)continue;const d=20.4+q()*1.4,x=Math.sin(an)*d,z=Math.cos(an)*d;if(k%2)mush(x,z,1.5+q()*.9,MC[k%4]);else{const c=['#4ee6cf','#8fb0ff','#ff7ac2','#ffd34d'][(k/2)%4|0];cry(K,x,-.1,z,2.6+q()*2,.5,c,(q()-.5)*.3,(q()-.5)*.4);cry(K,x+.7,-.1,z+.4,1.4,.3,c,.1,-.4);cry(K,x-.6,-.1,z+.3,1.7,.32,c,.1,.35)}k++}
  for(const [x,z] of [[-15,-3],[15,-3],[-5.6,-12.3],[5.6,-12.3]]){mush(x,z,1.35,MC[k++%4]);OBST.h3.push([x,z,.6])}
  for(let a=-.9;a<=.9;a+=.17){const d=21.8;K.add(G.ico,q()<.5?'#8b6cf0':'#5a3fb8',[Math.sin(a)*d,.15,Math.cos(a)*d],[a*3,a,0],[.8,.5,.6])}
  // בתי חלל: כיפות וטיל
  [[-15.5,-10.5,'#ff8fd0'],[-18,3,'#ffd34d'],[18,3,'#4ee6cf']].forEach(([x,z,c])=>{const H=new Kit();H.add(G.c,'#e8e2ff',[0,.55,0],[0,0,0],[2,1.1,2]).add(G.half,c,[0,1.1,0],[0,0,0],[2,1.8,2]).add(G.t,'#ffffff',[0,1.1,0],[Math.PI/2,0,0],[2,2,1]).add(rbox(1,1.4,.3,.45),'#3b2a80',[0,.7,1.95]).add(G.c,'#9aa3b5',[0,3.2,0],[0,0,0],[.04,.8,.04]).add(G.s,'#ff5a7a',[0,3.65,0],[0,0,0],.15);for(const s of [1,-1])H.add(G.s,'#fff3c4',[s*1.15,1.75,1.22],[0,0,0],.34);K.kit(H,[x,0,z],[0,Math.atan2(-x,2-z),0],1.1);OBST.h3.push([x,z,2.3])});
  {const H=new Kit();H.add(G.s,'#f4f0ff',[0,2.5,0],[0,0,0],[1,2.4,1]).add(G.k,'#ff5a7a',[0,4.55,0],[0,0,0],[.62,1,.62]).add(G.c,'#4aa8ff',[0,3.1,.75],[Math.PI/2,0,0],[.36,.4,.36]).add(G.t,'#ffd34d',[0,3.1,.95],[0,0,0],[.38,.38,.5]);for(let i=0;i<4;i++){const a=i/4*6.283+.78;H.add(G.s,'#ff5a7a',[Math.sin(a)*1,.85,Math.cos(a)*1],[0,a,0],[.1,.95,.42])}K.kit(H,[15.5,0,-10.5],[0,-.6,0],1.25);OBST.h3.push([15.5,-10.5,1.8])}
  // שמיים: כוכב לכת, כוכבים ואיים צפים
  const pl=new Kit();pl.add(G.s,(x,y)=>['#ff9d7a','#ffb98a','#ff8a80','#ffc79a'][Math.abs(Math.floor(y*1.3+Math.sin(x)*.2))%4],[0,0,0],[0,0,.3],5.6).add(new T.RingGeometry(7,10,70),'#ffd9b0',[0,0,0],[-1.25,.25,0]).add(new T.RingGeometry(10.3,11,70),'#ffb3d6',[0,0,0],[-1.25,.25,0]);const pm=new T.Mesh(pl.build(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,fog:false}));pm.position.set(-17,13,-46);
  const sp=[];for(let i=0;i<420;i++){const a=q()*6.3,e=q()*1.3,d=80;sp.push(Math.sin(a)*Math.cos(e)*d,Math.sin(e)*d-6,Math.cos(a)*Math.cos(e)*d)}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));const st=new T.Points(sg,new T.PointsMaterial({color:'#fff6df',size:2.6,sizeAttenuation:false,fog:false}));mov.push(t=>{st.rotation.y=t*.006});
  const fl=[];for(let i=0;i<6;i++){const F=new Kit(),s=1+q()*1.3;F.add(G.ico,'#5a3fb8',[0,-.6,0],[0,0,0],[1.5*s,1.1*s,1.3*s]).add(G.c,'#8b6cf0',[0,0,0],[0,0,0],[1.45*s,.35,1.3*s]);cry(F,0,.1,0,1.3*s,.25*s,['#4ee6cf','#ff7ac2','#ffd34d'][i%3]);const m=new T.Mesh(F.build(),MAT),a=Math.PI+(i-2.5)*.42;m.position.set(Math.sin(a)*(31+q()*6),2+q()*6,Math.cos(a)*(31+q()*6));const y=m.position.y;mov.push(t=>{m.position.y=y+Math.sin(t*.5+i*2)*.6;m.rotation.y=t*.06+i});fl.push(m)}
  const ffG=new T.BufferGeometry(),fp=new Float32Array(60*3);for(let i=0;i<60;i++){const a=q()*6.3,d=q()*20;fp[i*3]=Math.sin(a)*d;fp[i*3+1]=.4+q()*3.4;fp[i*3+2]=Math.cos(a)*d}ffG.setAttribute('position',new T.BufferAttribute(fp,3));const ff=new T.Points(ffG,new T.PointsMaterial({color:'#b8fff0',size:.11,transparent:true,opacity:.9}));mov.push(t=>{ff.position.y=Math.sin(t*.7)*.35;ff.rotation.y=t*.02});
  ring.userData.mid=ring2.userData.mid=1;return[mid,ring,ring2,pm,st,ff,...fl]}

export function makeWorld(id){const th=TH[id],sc=new T.Scene();sc.background=skyTex(th.sky);sc.fog=new T.Fog(th.fog,34,80);lights(sc,th,15);
  const K=new Kit(),GK=new Kit(),mov=[],q=rng(id==='h3'?11:7);const ex=(id==='h3'?h3:hadar)(K,GK,mov,q);stairs(K,th.stairs,mix(th.stairs,'#ffffff',.35));spots(K,GK,id);
  const m=new T.Mesh(K.build(),MAT);m.receiveShadow=true;m.castShadow=true;const g=new T.Mesh(GK.build(),GLOW);sc.add(m,g,...ex);
  const p=makePortal(th);p.position.set(PORTAL.x,1.5,PORTAL.z-.6);sc.add(p);mov.push(t=>{p.userData.spin.rotation.z=-t*1.1});
  const ob=OBST[id];
  const mids=ex.filter(m=>m.userData.mid);
  return{scene:sc,update:t=>{for(const f of mov)f(t)},mid(v){for(const m of mids)m.visible=v},
    // דוחף החוצה ממכשולים ומשוליים
    fix(v){for(const [x,z,r] of ob){const dx=v.x-x,dz=v.z-z,d=Math.hypot(dx,dz),rr=r+.45;if(d<rr){const k=rr/(d||.01);v.x=x+dx*k;v.z=z+dz*k}}
      if(v.z<-10.2&&Math.abs(v.x)<2.6){if(Math.abs(v.x)>1.75)v.x=Math.sign(v.x)*(Math.abs(v.x)<2.1?1.75:2.65);if(v.z<-15.3)v.z=-15.3}
      const d=Math.hypot(v.x,v.z),m=R-3.2;if(d>m){v.x*=m/d;v.z*=m/d}return v}}}

// ---- החדר ----
export const ROOM={wall:['#8f7bff','#ffb38a','#8fd6c0','#8fc4ff','#ff9fc6','#ffe08a','#b9a3ff','#c9d3e0'],floor:['#e0b17c','#c98d5c','#f1e6d6','#9fb7d9','#d9a5c9','#a9cf9a'],items:['בלונים','דגל','אוהל','כדורסל','פסל כוכב','צמח']};
export function makeHome(id,cfg){const th=TH[id],sc=new T.Scene();sc.background=skyTex(th.sky);sc.fog=null;lights(sc,th,9);const K=new Kit(),GK=new Kit();
  const wall=ROOM.wall[cfg.w]||th.wall,fl=ROOM.floor[cfg.f]||'#e0b17c',wd=mix(wall,'#000000',.12),wl=mix(wall,'#ffffff',.65);const has=i=>(cfg.i>>i)&1;
  K.add(rbox(6.4,.5,5.4,.08),mix(fl,'#000000',.25),[0,-.27,0]);for(let i=0;i<8;i++)K.add(G.b,i%2?fl:mix(fl,'#ffffff',.12),[-2.8+i*.8,-.01,0],[0,0,0],[.78,.05,5.36]);
  K.add(rbox(6.4,3.9,.3,.08),wall,[0,1.9,-2.7]).add(G.b,wl,[0,.16,-2.52],[0,0,0],[6.3,.3,.06]);K.add(rbox(5.4,3.9,.3,.08),wd,[-3.2,1.9,0],[0,Math.PI/2,0]).add(G.b,wl,[-3.02,.16,0],[0,0,0],[.06,.3,5.3]);
  // חלון
  K.add(rbox(1.7,1.5,.16,.3),'#ffffff',[1.5,2.3,-2.55]);GK.add(rbox(1.42,1.22,.04,.22),id==='h3'?'#4a2aa0':'#9fdcff',[1.5,2.3,-2.45]);if(id==='h3')GK.add(G.s,'#ffb08a',[1.25,2.5,-2.43],[0,0,0],[.26,.26,.02]).add(G.sl,'#fff',[1.8,2.55,-2.42],[0,0,0],.035).add(G.sl,'#fff',[1.95,2.1,-2.42],[0,0,0],.03);else GK.add(G.s,'#ffe14a',[1.2,2.55,-2.43],[0,0,0],[.2,.2,.02]).add(G.s,'#7ccf5c',[1.55,1.85,-2.43],[0,0,0],[.6,.16,.02]);
  K.add(G.b,'#ffffff',[1.5,2.3,-2.42],[0,0,0],[.06,1.3,.05]).add(G.b,'#ffffff',[1.5,2.3,-2.42],[0,0,0],[1.5,.06,.05]);
  // מיטה
  const bc=id==='h3'?'#4bc8c0':'#ff9a3d';K.add(rbox(1.7,.45,2.6,.1),'#fff6e6',[-2.1,.3,-1.2]).add(rbox(1.66,.34,1.75,.16),bc,[-2.1,.6,-.75]).add(rbox(1.2,.3,.6,.14),'#ffffff',[-2.1,.68,-2.05]).add(rbox(1.8,1.3,.2,.3),mix(bc,'#000000',.15),[-2.1,.65,-2.5]);
  // מדף וספרים, מנורה, שטיח, תמונה
  K.add(rbox(1.5,.1,.4,.03),'#fff6e6',[-.35,2.45,-2.4]);['#ff6b6b','#ffcf4a','#4aa8ff','#5fbf6a','#c77dff'].forEach((c,i)=>K.add(rbox(.13,.5-(i%3)*.06,.3,.02),c,[-.85+i*.155,2.74-(i%3)*.03,-2.4]));K.add(G.s,'#ffb13d',[.15,2.66,-2.38],[0,0,0],.17);
  K.add(G.c,'#ffffff',[2.7,.03,-2.1],[0,0,0],[.28,.06,.28]).add(G.c,'#ffffff',[2.7,.8,-2.1],[0,0,0],[.04,1.6,.04]);GK.add(G.tap,'#ffeeb0',[2.7,1.75,-2.1],[0,0,0],[.38,.5,.38]);
  const ru=id==='h3'?['#4b3aa8','#7f6af0','#5ef2d6']:['#ff9326','#fff1cf','#ffb547'];[1.45,1.25,.95].forEach((r,i)=>K.add(G.c,ru[i],[.3,.03+i*.012,.55],[0,0,0],[r,.03,r]));
  // קישוטים שבוחרים
  if(has(0))[['#ff6b8a',0,0],['#ffd34d',.3,.25],['#5ec8ff',-.25,.35]].forEach(([c,x,y])=>{K.add(G.c,'#ffffff',[-2.9+.35+x*.5,1.9+y*.4,.9],[0,0,x*.3],[.008,1.4,.008]).add(G.s,c,[-2.55+x,2.9+y*.6,.9],[0,0,0],[.26,.31,.26])});
  if(has(1)){K.add(G.b,'#ffffff',[-3.01,3.2,1.1],[0,0,0],[.02,.02,2.6]);for(let i=0;i<6;i++)K.add(G.k4,['#ff6b6b','#ffd34d','#4aa8ff','#5fbf6a'][i%4],[-2.99,3,0+i*.44],[Math.PI,0,0],[.02,.4,.2])}
  if(has(2)){K.add(new T.ConeGeometry(.95,1.7,6,1,true),(x,y,z)=>'#fff3da',[-2.1,.85,1.55],[0,.5,0]).add(new T.ConeGeometry(.97,1.72,6,1,true,0,1.05),'#ff8f6b',[-2.1,.86,1.55],[0,.55,0]).add(G.c,'#b07a4f',[-2.1,1.8,1.55],[0,0,0],[.03,.5,.03])}
  if(has(3)){K.add(rbox(.95,.7,.06,.06),'#ffffff',[.2,3.35,-2.5]).add(G.t,'#ff6a2b',[.2,3.1,-2.2],[Math.PI/2,0,0],[.25,.25,.5]).add(G.s,'#ff8a3c',[1.35,.24,-1.7],[0,0,0],.24).add(G.t,'#3a2a2a',[1.35,.24,-1.7],[.4,.6,0],[.236,.236,.1])}
  if(has(4)){K.add(rbox(.6,.5,.6,.06),'#ffffff',[.5,.25,-2.1]).add(G.star,'#ffcf3d',[.5,.98,-2.1],[0,.2,0],.45)}
  if(has(5)){K.add(G.tap,'#e07a4f',[1.95,.28,-2.15],[Math.PI,0,0],[.3,.55,.3]);for(let i=0;i<7;i++){const a=i*.9;K.add(G.s,i%2?'#3fa552':'#57bf63',[1.95+Math.sin(a)*.22,.95+(i%3)*.14,-2.15+Math.cos(a)*.18],[Math.cos(a)*.5,0,-Math.sin(a)*.6],[.1,.42,.05])}}
  // גרם המדרגות אל השער
  const s1=th.stairs,s2=mix(s1,'#ffffff',.35);for(let i=0;i<7;i++)K.add(rbox(.62,.3+.0,2.2,.05),i%2?s1:s2,[3.5+i*.6,-.18-i*.36,.9]).add(G.b,mix(s1,'#000000',.2),[3.5+i*.6,-.6-i*.36,.9],[0,0,0],[.58,.7,2.1]);
  K.add(rbox(3.2,.5,3.4,.1),s1,[8.9,-2.95,.9]);for(const z of [-.25,2.05])for(let i=0;i<4;i++)K.add(G.c,s2,[3.4+i*1.35,.35-i*.81,z],[0,0,0],[.05,1,.05]).add(G.sl,'#ffd34d',[3.4+i*1.35,.9-i*.81,z],[0,0,0],.1);
  const m=new T.Mesh(K.build(),MAT);m.castShadow=m.receiveShadow=true;const g=new T.Mesh(GK.build(),GLOW);const p=makePortal(th);p.position.set(9.6,-2.75,.9);p.rotation.y=-.95;sc.add(m,g,p);
  return{scene:sc,update:t=>{p.userData.spin.rotation.z=-t*1.1;p.userData.spin.scale.x=1+Math.sin(t*2)*.02},dispose(){m.geometry.dispose();g.geometry.dispose()}}}
export function homeGround(x,z){if(x<3.2)return .02;const i=Math.min(Math.floor((x-3.2)/.6),7);return i>=7?-2.7:-.03-i*.36}

// תיבת אוצר לחפש את המטמון, וטבעת לתופס
export function chest(){const K=new Kit();K.add(rbox(.95,.5,.65,.07),'#b5713c',[0,.27,0]).add(G.c,'#c98448',[0,.52,0],[0,0,Math.PI/2],[.325,.93,.325]);for(const x of [-.33,0,.33])K.add(rbox(.09,.54,.69,.02),'#ffc933',[x,.27,0]).add(G.c,'#ffc933',[x,.52,0],[0,0,Math.PI/2],[.345,.09,.345]);K.add(rbox(.2,.22,.1,.04),'#ffe27a',[0,.46,.34]);K.add(G.star,'#ffe14a',[0,1.35,0],[0,0,0],.26);const m=new T.Mesh(K.build(),MAT);m.castShadow=true;return m}
export function itRing(){const g=new T.Group(),m=new T.Mesh(new T.TorusGeometry(.85,.09,8,36),new T.MeshBasicMaterial({color:'#ff3b4e'}));m.rotation.x=Math.PI/2;m.position.y=.1;const a=new T.Mesh(new T.ConeGeometry(.2,.38,4),new T.MeshBasicMaterial({color:'#ff3b4e'}));a.rotation.x=Math.PI;a.name='a';g.add(m,a);return g}
