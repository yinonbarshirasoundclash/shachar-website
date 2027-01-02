// הממדון: דמות מקורית בעיצוב אישי + בעלי החיים
import * as T from 'three';
import {Kit,G,MAT,rbox,mix} from './geo.js';
export const PAL=['#ff6b6b','#ff9a3d','#ffcf4a','#a5d94f','#3fb872','#2fc4b2','#4aa8ff','#4b6bff','#8a63f2','#c77dff','#ff7ac2','#b07a4f','#f4efe6','#8d97a8','#33384d',
  // מיוחדים: זהב, כסף, ורוד, טורקיז וסגול מנצנצים, קשת, קשת מנצנצת, קשת פסטל
  '#ffc42e!1','#d5deee!1','#ff6fbf!1','#2fd3c0!1','#9a6bff!1','#ffffff!2','#ffffff!3','#ffffff!4'];
const WHITE='#ffffff',INK='#232338';
// רשימת האפשרויות. key = שדה במראה, n = כמה אפשרויות, c = שדה הצבע
export const PARTS={
  b:{n:6},p:{n:7,c:'pc'},e:{n:6},m:{n:6},t:{n:9,c:'tc'},w:{n:8,c:'wc'},h:{n:9,c:'hc'},g:{n:5,c:'gc'},n:{n:5,c:'nc'},k:{n:6,c:'kc'},d:{n:8,c:'dc'},r:{n:13,c:'rc'}
};
export const KEYS=['b','c','p','pc','e','m','t','tc','w','wc','h','hc','g','gc','n','nc','k','kc','d','dc','r','rc']; // r תמיד בסוף: כך עיצובים ישנים ממשיכים לעבוד
const maxOf=k=>PARTS[k]?PARTS[k].n:PAL.length;
export const enc=l=>KEYS.map(k=>l[k]|0).join('.');
export const dec=s=>{const a=String(s||'').split('.');const o={};KEYS.forEach((k,i)=>{const v=parseInt(a[i])||0;o[k]=Math.min(Math.max(v,0),maxOf(k)-1)});return o};
export function randLook(r=Math.random){const R=n=>Math.floor(r()*n),o={};KEYS.forEach(k=>o[k]=R(maxOf(k)));
  for(const k of ['g','n','k','d','p'])if(r()<.68)o[k]=0;if(r()<.55)o.h=0;if(o.h)o.t=0;if(o.w===7)o.w=0;if([5,6,7].includes(o.t))o.t=0;if(r()<.35||o.h)o.r=0;return o}

// גוף: רדיוס לפי גובה, וחתך עגול או מרובע
const BODY=[
  {H:1.2,lo:.56,hi:.36,p:2.4,q:2,sq:2},     // אגס
  {H:1.08,lo:.56,hi:.56,p:2,q:2,sq:2},      // כדור
  {H:1.12,lo:.5,hi:.5,p:7,q:3,sq:5},        // קובייה
  {H:1.25,lo:.34,hi:.58,p:2.3,q:2,sq:2},    // תות
  {H:1.5,lo:.5,hi:.27,p:3,q:2,sq:2},        // טיפה גבוהה
  {H:1.0,lo:.64,hi:.5,p:3,q:2.4,sq:2.6}     // פודינג
];
const Y0=.13;
function rad(B,t){const u=Math.abs(2*t-1);return (B.lo+(B.hi-B.lo)*t)*Math.pow(Math.max(0,1-Math.pow(u,B.p)),1/B.q)}
function surf(B,t,a,off=0){const r=rad(B,t)+off,s=Math.sin(a),c=Math.cos(a),k=Math.pow(Math.pow(Math.abs(c),B.sq)+Math.pow(Math.abs(s),B.sq),-1/B.sq);return new T.Vector3(r*k*s,Y0+B.H*t,r*k*c)}
function _n(u,B,t,a){const e=.01,v=surf(B,t,a+e).sub(surf(B,t,a-e)),u2=surf(B,Math.min(t+e,.995),a).sub(surf(B,Math.max(t-e,.005),a));const n=new T.Vector3().crossVectors(v,u2).normalize();const p=surf(B,t,a);if(n.x*p.x+n.z*p.z+(n.y*(t-.5))*.2<0)n.negate();return n}
// קליפה סביב הגוף בין שני גבהים (חולצה, פסים). flare מרחיב את השוליים התחתונים
function shell(B,t0,t1,off,o={}){const R=o.rows||10,S=o.seg||28,a0=o.a0??0,a1=o.a1??Math.PI*2,full=a1-a0>6.28,P=[],I=[];
  for(let i=0;i<=R;i++){const t=t0+(t1-t0)*i/R,f=(o.flare||0)*Math.pow(1-i/R,1.5);for(let j=0;j<(full?S:S+1);j++){const a=a0+(a1-a0)*j/S;const v=surf(B,Math.min(Math.max(t,.001),.999),a,off+f+(o.wave?Math.sin(a*o.wave)*f*.25:0));P.push(v.x,v.y-(o.drop||0)*(1-i/R),v.z)}}
  const W=full?S:S+1;for(let i=0;i<R;i++)for(let j=0;j<S;j++){const a=i*W+j,b=i*W+(j+1)%W,c=a+W,d=b+W;I.push(a,b,c,b,d,c)}
  if(o.cap){const m=W*(R+1);P.push(0,P[1],0,0,P[P.length-2],0);for(let j=0;j<S;j++){const k=(j+1)%W;I.push(m,k,j,m+1,R*W+j,R*W+k)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
  if(o.two){const n=I.length;for(let i=0;i<n;i+=3)I.push(I[i],I[i+2],I[i+1]);g.setIndex(I)}return g}
const Z=new T.Vector3(0,0,1);
function stick(K,B,geom,col,t,a,sc,off=0,spin=0){const n=_n(null,B,t,a),p=surf(B,t,a).addScaledVector(n,off),q=new T.Quaternion().setFromUnitVectors(Z,n);if(spin)q.multiply(new T.Quaternion().setFromAxisAngle(Z,spin));
  K.addM(geom,col,new T.Matrix4().compose(p,q,Array.isArray(sc)?new T.Vector3(...sc):new T.Vector3(sc,sc,sc)))}

function eyes(K,B,e){const t=.67,a=B.hi<.3?.5:.38,s=B.hi<.3?.105:.13;
  const ball=(aa,tt,r)=>{stick(K,B,G.s,WHITE,tt,aa,[r,r*1.12,r*.55],0);stick(K,B,G.s,INK,tt-.004,aa*.94,[r*.58,r*.66,r*.3],r*.38);stick(K,B,G.sl,WHITE,tt+r*.28,aa*.94+.05,r*.2,r*.66)};
  if(e===0){ball(a,t,s);ball(-a,t,s)}
  else if(e===1)for(const q of [a,-a]){stick(K,B,G.s,INK,t,q,[s*.62,s*.85,s*.35],0);stick(K,B,G.sl,WHITE,t+.035,q+.05,s*.24,s*.3)}
  else if(e===2)for(const q of [a,-a])stick(K,B,G.arc,INK,t,q,[s*.75,s*.8,s*.6],.01);
  else if(e===3){ball(a*1.35,t,s*.85);ball(-a*1.35,t,s*.85);ball(0,t+.07,s*.9)}
  else if(e===4)for(const q of [a,-a]){stick(K,B,G.s,WHITE,t,q,[s*1.1,s*1.2,s*.5],0);stick(K,B,G.star,'#6a4bff',t,q,s*.72,s*.5)}
  else for(const q of [a,-a]){ball(q,t,s);stick(K,B,G.b,INK,t+.13,q,[s*1.5,s*.3,s*.3],.02,q>0?-.25:.25)}
}
function mouth(K,B,m){const t=.5;
  if(m===0)stick(K,B,G.arc,INK,t+.02,0,[.12,.09,.09],.005,Math.PI);
  else if(m===1){stick(K,B,G.s,'#7a1f3a',t,0,[.13,.1,.04],0);stick(K,B,G.s,'#ff8fa3',t-.035,0,[.08,.045,.05],.005)}
  else if(m===2){stick(K,B,G.arc,INK,t+.02,0,[.13,.08,.09],.005,Math.PI);stick(K,B,G.b,WHITE,t-.05,.03,[.07,.08,.04],.02)}
  else if(m===3){stick(K,B,G.arc,INK,t+.01,.16,[.075,.06,.07],.005,Math.PI);stick(K,B,G.arc,INK,t+.01,-.16,[.075,.06,.07],.005,Math.PI);stick(K,B,G.s,'#ff7a9a',t+.045,0,[.045,.035,.03],.01)}
  else if(m===4)stick(K,B,G.t,INK,t,0,[.055,.065,.1],0);
  else{stick(K,B,G.arc,INK,t+.03,0,[.13,.08,.09],.005,Math.PI);stick(K,B,G.s,'#ff6f91',t-.06,.09,[.05,.075,.03],.01)}
  for(const q of [.62,-.62])stick(K,B,G.s,'#ff9bb0',t+.05,B.hi<.3?q*1.2:q,[.07,.045,.015],0)}
function topPart(K,B,t,col,body){const y=Y0+B.H,w=B.hi;const d=mix(col,'#000000',.15);
  if(t===1)for(const s of [1,-1]){K.add(G.s,body,[s*w*.42,y+.22,0],[0,0,-s*.18],[.1,.34,.07]);K.add(G.s,col,[s*w*.42,y+.22,.045],[0,0,-s*.18],[.055,.24,.04])}
  if(t===2)for(const s of [1,-1]){K.add(G.k,body,[s*w*.62,y-.02,0],[0,0,-s*.35],[.16,.3,.1]);K.add(G.k,col,[s*w*.62,y-.03,.05],[0,0,-s*.35],[.09,.2,.07])}
  if(t===3)for(const s of [1,-1]){K.add(G.c,INK,[s*.16,y+.12,0],[0,0,-s*.4],[.02,.34,.02]);K.add(G.s,col,[s*.24,y+.32,0],[0,0,0],.085)}
  if(t===4)for(const s of [1,-1])K.add(G.k,col,[s*w*.6,y+.03,0],[0,0,-s*.5],[.1,.3,.1]);
  if(t===5)for(let i=0;i<5;i++)K.add(G.s,i%2?d:col,[(i-2)*.11,y+.04-Math.abs(i-2)*.035,.05],[0,0,(2-i)*.3],[.1,.14,.13]);
  if(t===6)for(let i=0;i<6;i++)K.add(G.k,i%2?d:col,[0,y+.1-Math.pow(i-1.5,2)*.018,.2-i*.11],[-.15*i+.2,0,0],[.06,.34,.1]);
  if(t===7){for(const s of [1,-1]){K.add(G.s,col,[s*(w+.2),y-.28,-.02],[0,0,s*.3],[.13,.24,.13]);K.add(G.s,d,[s*(w*.95),y-.16,0],[0,0,0],.07)}K.add(G.half,col,[0,y-.26,-.03],[0,0,0],[w*.98,.33,w*.98])}
  if(t===8){K.add(G.c,'#3b8f4c',[0,y+.09,0],[0,0,.1],[.022,.22,.022]);for(const s of [1,-1])K.add(G.s,mix(col,'#4fc06a',.35),[s*.12,y+.22,0],[0,0,s*.5],[.15,.06,.09])}
}
// תסרוקות. cov = יש כובע, אז משאירים רק מה שיוצא ממנו
function hair(K,B,r,col,cov){if(!r)return;const d=mix(col,'#000000',.16),l=mix(col,'#ffffff',.28),W=Math.max(rad(B,.84),.26),top=Y0+B.H,band='#ffffff';
  const S=(t,a,sc,c=col,off=0)=>{if(cov&&t>.84)return;stick(K,B,G.s,c,t,a,sc,off)},P=(x,y,z,sc,c=col,rot)=>K.add(G.s,c,[x,y,z],rot||[0,0,0],sc);
  const cap=(t0=.84)=>{if(!cov)K.add(shell(B,t0,.999,.05,{rows:6,cap:1}),col)},bangs=(n=5,w=.62,s=.12)=>{if(!cov)for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*2*w;S(.84,a,[s*.95,s*.85,s*.55],i%2?l:col,.02)}},
  backH=(t0,a=1.15,off=.055)=>{K.add(shell(B,t0,cov?.94:.9,off,{a0:a,a1:Math.PI*2-a,two:1,rows:8,seg:24}),col);const n=9;for(let i=0;i<n;i++){const q=a+(Math.PI*2-2*a)*i/(n-1);stick(K,B,G.s,i%2?d:col,t0+.01,q,[.125,.1,.085],.02)}};
  if(r===1){cap();bangs(6,.75,.12);for(const q of [1,-1])S(.76,q*1.2,[.09,.13,.06])}
  if(r===2){cap();bangs(6,.7,.125);backH(.5)}
  if(r===3){cap();if(!cov)for(const q of [1,-1]){S(.86,q*.38,[.2,.1,.07],col,.01);S(.8,q*.78,[.1,.15,.07])}backH(.14,1.25,.07)}
  if(r===4){cap(.82);bangs(4,.5,.1);const y=top-.02,z=-W*.75;if(!cov){K.add(G.t,band,[0,y,z],[.9,0,0],[.1,.1,.28]);P(0,y+.1,z-.12,[.15,.15,.15]);P(0,y-.04,z-.27,[.15,.2,.14],l,[.35,0,0]);P(0,y-.3,z-.3,[.13,.22,.12]);P(0,y-.52,z-.25,[.08,.14,.08],d)}else{const zz=-rad(B,.7);P(0,Y0+B.H*.66,zz-.1,[.13,.16,.12]);P(0,Y0+B.H*.48,zz-.14,[.11,.19,.1],l)}}
  if(r===5){cap(.82);bangs(5,.6,.11);for(const q of [1,-1]){const x=q*(rad(B,.78)+.05),y=Y0+B.H*.78;K.add(G.s,band,[x,y,0],[0,0,0],.07);P(x+q*.14,y+.02,0,[.15,.16,.15]);P(x+q*.2,y-.17,0,[.12,.18,.12],l,[0,0,q*.2])}}
  if(r===6){cap(.82);if(!cov)for(const q of [1,-1])S(.86,q*.4,[.21,.1,.07],col,.01);for(const q of [1,-1]){for(let i=0;i<5;i++){const t=.7-i*.11,p=surf(B,Math.max(t,.08),q*1.02,.085);K.add(G.s,i%2?l:col,[p.x,p.y,p.z],[0,0,q*(i%2?.5:-.5)],[.1,.085,.085])}const p=surf(B,.16,q*1.02,.09);K.add(G.s,band,[p.x,p.y,p.z],[0,0,0],.05);P(p.x,p.y-.08,p.z,[.06,.08,.05],d)}}
  if(r===7){cap(.82);bangs(5,.6,.1);if(cov){const z=-rad(B,.68);P(0,Y0+B.H*.68,z-.12,.16)}else{K.add(G.t,band,[0,top+.03,-.03],[Math.PI/2,0,0],[.13,.13,.3]);P(0,top+.16,-.03,[.2,.18,.2]);P(.05,top+.24,.03,[.11,.07,.11],l)}}
  if(r===8){const q4=B.sq>3,k=q4?1.5:1.22,c=[0,Y0+B.H*(q4?.9:.86),q4?-.04:-.1];if(!cov)P(c[0],c[1]+.1,c[2],[W*k,W*1.02,W*k*.88]);for(let i=0;i<22;i++){const a=i*2.4,e=i/22;if(cov&&e>.45)continue;const y=-.35+e*1.35,q=Math.sqrt(Math.max(0,1-Math.pow(e*.95,2)));const x=Math.sin(a)*q*W*k,z=Math.cos(a)*q*W*k*.88+c[2];if(z>.06&&y<(q4?.2:.42))continue;P(x,c[1]+y*W*.95,z,.15,i%3?col:l)}}
  if(r===9){cap();for(let i=0;i<26;i++){const t=.5+(i%5)*.105,a=.95+((i*.618)%1)*(Math.PI*2-1.9);S(t,a,[.105,.105,.095],[col,l,d][i%3],.05)}if(!cov)for(let i=0;i<8;i++)S(.85+(i%2)*.06,(i/7-.5)*1.7,[.1,.1,.085],i%2?l:col,.03)}
  if(r===10){cap(.84);if(!cov)for(let i=0;i<15;i++){const ring=i<9,a=ring?i/9*6.283:i/6*6.283+.3,t=ring?.88:.965,n=_n(null,B,t,a),p=surf(B,t,a,.02);n.y+=.55;n.normalize();K.addM(G.k,i%2?l:col,new T.Matrix4().compose(p.addScaledVector(n,.12),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),n),new T.Vector3(.1,.34,.1)))}}
  if(r===11&&!cov)for(let i=0;i<7;i++){const u=i/6,z=W*(.75-u*1.6),y=top-.06-Math.pow(u-.42,2)*.5;K.add(G.k,i%2?l:col,[0,y+.14,z],[.5-u*1.3,0,0],[.075,.42,.12])}
  if(r===12){cap();bangs(5,.62,.115);backH(.36,1.2,.06);if(!cov){for(const q of [1,-1])stick(K,B,G.s,'#ff5d9e',.86,.85,[.12,.08,.05],.11,q*.5+(q<0?Math.PI:0));const p=surf(B,.86,.85,.14);for(const q of [1,-1])K.add(G.s,'#ff5d9e',[p.x+q*.09,p.y+.02,p.z],[0,.8,q*.5],[.1,.065,.05]);K.add(G.s,'#ffd34d',[p.x,p.y+.02,p.z+.03],[0,0,0],.045)}}
}
function wear(K,B,w,col){const d=mix(col,'#000000',.18),l=mix(col,'#ffffff',.55);
  if(w===1)K.add(shell(B,.1,.42,.028),col).add(shell(B,.1,.13,.036,{rows:2}),d);
  if(w===2)for(let i=0;i<5;i++)K.add(shell(B,.1+i*.064,.1+(i+1)*.064,.028,{rows:2}),i%2?WHITE:col);
  if(w===3){K.add(shell(B,.1,.42,.03,{flare:.26,two:1,wave:6,seg:48}),col)}
  if(w===4){K.add(shell(B,.1,.42,.028),col);stick(K,B,G.star,'#ffd34d',.3,0,.11,.05)}
  if(w===5){K.add(shell(B,.2,.3,.03,{flare:.34,two:1,wave:8,seg:56}),l);K.add(shell(B,.22,.3,.04,{flare:.24,two:1,wave:7,seg:56}),col);K.add(shell(B,.29,.33,.03,{rows:2}),d)}
  if(w===6){K.add(shell(B,.03,.24,.028),col);K.add(shell(B,.22,.26,.036,{rows:2}),d)}
  if(w===7){K.add(shell(B,.1,.44,.03),col);K.add(shell(B,.1,.44,.034,{a0:-.07,a1:.07,seg:3}),WHITE);for(const t of [.18,.27,.36])stick(K,B,G.s,d,t,0,.028,.045);K.add(shell(B,.4,.46,.06,{rows:3}),l)}
}
function hat(K,B,h,col){const y=Y0+B.H*.86,w=Math.max(rad(B,.86)*1.06,.27),d=mix(col,'#000000',.2),l=mix(col,'#ffffff',.5);
  if(h===1){K.add(G.half,col,[0,y,0],[0,0,0],[w,w*.85,w]);K.add(G.s,d,[0,y+.02,w*.95],[.12,0,0],[w*.75,.03,w*.6]);K.add(G.s,d,[0,y+w*.85,0],[0,0,0],.045)}
  if(h===2){for(let i=0;i<7;i++){const a=i/7*Math.PI*2;K.add(G.k4,'#ffc933',[Math.sin(a)*w*.72,y+.26,Math.cos(a)*w*.72],[0,a,0],[.09,.22,.05]);K.add(G.sl,col,[Math.sin(a)*w*.77,y+.38,Math.cos(a)*w*.77],[0,0,0],.045)}K.add(new T.CylinderGeometry(w*.78,w*.78,.16,24,1,false),'#ffc933',[0,y+.14,0])}
  if(h===3){K.add(G.half,col,[0,y,0],[0,0,0],[w*1.05,w*.95,w*1.05]);K.add(G.t,l,[0,y+.02,0],[Math.PI/2,0,0],[w*1.0,w*1.0,.5]);K.add(G.s,WHITE,[0,y+w*.98,0],[0,0,0],.12)}
  if(h===4){K.add(G.k,col,[0,y+.36,0],[0,0,0],[w*.68,.6,w*.68]);K.add(G.s,WHITE,[0,y+.68,0],[0,0,0],.08);for(let i=0;i<6;i++){const a=i*2.1;K.add(G.sl,l,[Math.sin(a)*w*(.55-i*.07),y+.16+i*.07,Math.cos(a)*w*(.55-i*.07)],[0,0,0],.045)}}
  if(h===5){for(let i=0;i<9;i++){const a=i/9*Math.PI*2,x=Math.sin(a)*w*.95,z=Math.cos(a)*w*.95;K.add(G.s,i%3?col:WHITE,[x,y+.1,z],[0,0,0],.09);K.add(G.sl,'#ffd34d',[x*1.16,y+.11,z*1.16],[0,0,0],.045)}}
  if(h===6){K.add(G.arcT,d,[0,y-.1,0],[0,0,0],[w*1.1,w*1.28,w*.3]);for(const s of [1,-1]){K.add(G.c,col,[s*w*1.14,y-.14,0],[0,0,Math.PI/2],[.15,.13,.15]);K.add(G.c,l,[s*w*1.14+s*.07,y-.14,0],[0,0,Math.PI/2],[.09,.03,.09])}}
  if(h===7){K.add(G.c,d,[0,y+.06,0],[0,0,0],[w*1.5,.045,w*1.5]);K.add(G.tap,col,[0,y+.28,0],[0,0,0],[w*.85,.42,w*.85]);K.add(G.c,l,[0,y+.13,0],[0,0,0],[w*.85,.08,w*.85])}
  if(h===8)for(const s of [1,-1])K.add(G.s,col,[w*.5+s*.13,y+.16,w*.45],[0,0,s*.45],[.14,.1,.06]),K.add(G.s,d,[w*.5,y+.16,w*.48],[0,0,0],.05);
}
function glasses(K,B,g,col){const t=.67,a=B.hi<.3?.5:.38,s=B.hi<.3?.13:.16;
  if(g<1)return;for(const q of [a,-a]){
    if(g===1)stick(K,B,G.sq,col,t,q,[s*1.12,s*.95,s],.09);
    if(g===2)stick(K,B,G.s,INK,t,q,[s*1.05,s*.85,.05],.08),stick(K,B,G.t,col,t,q,[s,s*.82,s*.9],.09);
    if(g===3)stick(K,B,G.star,col,t,q,[s*1.25,s*1.25,s*.5],.1),stick(K,B,G.s,INK,t,q,[s*.5,s*.5,.05],.13);
    if(g===4)stick(K,B,G.heart,col,t,q,[s*1.1,s*1.1,s*.5],.1),stick(K,B,G.s,INK,t,q,[s*.5,s*.45,.05],.13)}
  stick(K,B,G.b,col,t+.01,0,[.12,.03,.03],.12)}
function neck(K,B,n,col){const d=mix(col,'#000000',.2);
  if(n===1){K.add(shell(B,.4,.47,.05,{rows:4}),col);stick(K,B,rbox(.15,.34,.06,.04),col,.33,.35,1,.07);stick(K,B,rbox(.15,.06,.065,.02),WHITE,.26,.35,1,.075)}
  if(n===2){for(const s of [1,-1])stick(K,B,G.k,col,.43,s*.17,[.09,.16,.05],.06,s*Math.PI/2);stick(K,B,G.s,d,.43,0,.045,.07)}
  if(n===3)for(let i=-5;i<=5;i++)stick(K,B,G.sl,i%2?col:WHITE,.44-.05*Math.cos(i*.3),i*.24,.05,.045);
  if(n===4){stick(K,B,G.c,'#ffc933',.36,0,[.11,.04,.11],.05);K.add(shell(B,.43,.45,.03,{rows:2,a0:-1.5,a1:1.5}),col);stick(K,B,G.star,WHITE,.36,0,.07,.07)}
}
function back(K,B,k,col){const d=mix(col,'#000000',.2),l=mix(col,'#ffffff',.5),z=-rad(B,.4),y=Y0+B.H*.4;
  if(k===1){K.add(rbox(.5,.54,.26,.1),col,[0,y,z-.1]);K.add(rbox(.34,.22,.1,.05),d,[0,y-.1,z-.26]);K.add(G.s,l,[0,y-.02,z-.32],[0,0,0],.035)}
  if(k===2)K.add(shell(B,.02,.46,.07,{a0:Math.PI*.55,a1:Math.PI*1.45,flare:.3,two:1,seg:16}),(x,yy)=>yy<y-.28?l:col);
  if(k===3)for(const s of [1,-1]){K.add(G.s,col,[s*.38,y+.2,z-.1],[0,s*.5,s*-.6],[.16,.4,.05]);K.add(G.s,l,[s*.32,y-.14,z-.1],[0,s*.5,s*-1.1],[.12,.27,.045])}
  if(k===4){for(const s of [1,-1]){K.add(G.c,col,[s*.15,y,z-.14],[0,0,0],[.12,.44,.12]);K.add(G.k,d,[s*.15,y+.3,z-.14],[0,0,0],[.12,.18,.12]);K.add(G.k,'#ff9a3d',[s*.15,y-.32,z-.14],[Math.PI,0,0],[.09,.22,.09])}}
  if(k===5){K.add(G.s,col,[0,y,z-.04],[0,0,0],[.44,.46,.22]);for(let i=0;i<6;i++){const a=i/6*6.28;K.add(G.s,d,[Math.sin(a)*.25,y+Math.cos(a)*.26,z-.16],[0,0,0],[.1,.1,.08])}K.add(G.s,d,[0,y,z-.21],[0,0,0],[.12,.12,.08])}
}
function hand(K,d,col){const l=mix(col,'#ffffff',.5);// יחסית לכף היד
  if(d===1){K.add(G.c,'#9aa3b5',[0,.42,.05],[0,0,0],[.01,.8,.01]);K.add(G.s,col,[0,1.02,.05],[0,0,0],[.25,.3,.25]);K.add(G.sl,WHITE,[.1,1.14,.2],[0,0,0],.05)}
  if(d===2){K.add(G.c,'#fff2c9',[0,.16,.08],[.3,0,0],[.022,.46,.022]);K.add(G.star,col,[0,.44,.17],[.3,0,0],.15)}
  if(d===3){K.add(G.c,'#8a5a3a',[0,.3,.05],[0,0,0],[.02,.8,.02]);K.add(rbox(.36,.24,.03,.03),col,[.2,.56,.05]);K.add(G.heart,WHITE,[.2,.56,.07],[0,0,0],.07)}
  if(d===4){K.add(G.k,'#e0a566',[0,.06,.08],[Math.PI,0,0],[.09,.26,.09]);K.add(G.s,col,[0,.22,.08],[0,0,0],.11);K.add(G.s,l,[0,.34,.08],[0,0,0],.085);K.add(G.sl,'#ff4d5e',[0,.43,.08],[0,0,0],.04)}
  if(d===5){K.add(G.s,col,[0,.03,.16],[0,0,0],.17);K.add(G.t,WHITE,[0,.03,.16],[.6,0,0],[.165,.165,.12])}
  if(d===6){K.add(G.c,'#3b8f4c',[0,.14,.06],[0,0,0],[.018,.4,.018]);for(let i=0;i<6;i++){const a=i/6*6.28;K.add(G.s,col,[Math.sin(a)*.1,.38+Math.cos(a)*.1,.08],[0,0,0],[.065,.065,.04])}K.add(G.s,'#ffd34d',[0,.38,.1],[0,0,0],.06)}
  if(d===7){K.add(rbox(.3,.36,.08,.03),col,[0,.08,.14]);K.add(rbox(.27,.33,.085,.01),WHITE,[.015,.08,.14]);K.add(rbox(.3,.36,.03,.03),col,[0,.08,.19]);K.add(G.star,'#ffd34d',[0,.1,.21],[0,0,0],.08)}
}
const HI=G.s;const withRes=(low,f)=>{G.s=low?G.sl:HI;try{return f()}finally{G.s=HI}};
export const buildParts=(l,low)=>withRes(low,()=>_build(l,low));
function _build(l,low){const B=BODY[l.b],col=PAL[l.c],pc=PAL[l.pc],lite=mix(col,'#ffffff',.55),dark=mix(col,'#000000',.14),K=new Kit();
  K.add(shell(B,0.001,.999,0,low?{rows:14,seg:24,cap:1}:{rows:22,seg:36,cap:1}),col);
  if(![1,2,3,4,7].includes(l.w))stick(K,B,G.s,lite,.3,0,[rad(B,.3)*.62,B.H*.24,.05],-.02);
  if(l.p===1)for(const [t,a,s] of [[.25,1.3,.11],[.45,2,.13],[.7,1.5,.09],[.3,2.9,.12],[.62,2.9,.14],[.35,-1.4,.12],[.58,-1.9,.1],[.78,-1.3,.07],[.85,2.6,.08],[.22,-2.3,.1]])stick(K,B,G.s,pc,t,a,[s,s,.02],0);
  if(l.p===2)for(const t of [.14,.3,.46,.78,.9])K.add(shell(B,t,t+.065,.008,{rows:2,a0:t>.1&&t<.5?.62:.01,a1:t>.1&&t<.5?5.66:6.27,seg:30}),pc);
  if(l.p===3)stick(K,B,G.heart,pc,.3,0,.15,.02);
  if(l.p===4)stick(K,B,G.star,pc,.3,0,.17,.02);
  if(l.p===5)['#ff6b6b','#ffb13d','#ffe14a','#4fc06a','#4aa8ff','#a06bff'].forEach((c,i)=>K.add(shell(B,.14+i*.05,.19+i*.05,.009,{rows:2}),c));
  if(l.p===6)for(let i=0;i<16;i++)stick(K,B,G.star,pc,.2+((i*37)%70)/100,.9+((i*53)%100)/100*4.5,.05,.005,i);
  hair(K,B,l.r,PAL[l.rc],!!l.h&&![5,6,8].includes(l.h));
  topPart(K,B,l.h&&l.h!==8&&[5,6].includes(l.t)?0:l.t,PAL[l.tc],col);
  wear(K,B,l.w,PAL[l.wc]);hat(K,B,l.h,PAL[l.hc]);glasses(K,B,l.g,PAL[l.gc]);neck(K,B,l.n,PAL[l.nc]);back(K,B,l.k,PAL[l.kc]);mouth(K,B,l.m);
  const E=new Kit();eyes(E,B,l.e);
  const sleeve=[1,2,3,4,7].includes(l.w)?PAL[l.wc]:null,ar=rad(B,.42);
  const arm=(s,item)=>{const A=new Kit();A.add(G.s,col,[s*.06,-.14,0],[0,0,s*.35],[.075,.21,.085]);A.add(G.s,col,[s*.13,-.31,0],[0,0,0],.085);if(sleeve)A.add(G.s,sleeve,[s*.03,-.06,0],[0,0,s*.35],[.1,.14,.11]);
    if(item){const H=new Kit();hand(H,item,PAL[l.dc]);A.kit(H,[s*.16,-.3,.06])}return A.build()};
  const shoe=l.w===6?PAL[l.wc]:dark;
  const foot=()=>new Kit().add(G.s,shoe,[0,0,.05],[0,0,0],[.15,.1,.2]).build();
  const fx=Math.max(rad(B,.14)*.55,.15);
  return{body:K.build(),eyes:E.build(),eyeY:Y0+B.H*.67,armL:arm(-1,0),armR:arm(1,l.d),foot:foot(),ax:ar*.94,ay:Y0+B.H*.43,fx,H:Y0+B.H+(l.h||l.t?.35:.05)}}

// ---- בעלי חיים ----
export const PETS=['','כלב','חתול','ארנב','אוגר','תוכי','צב','דרקון קטן','חד־קרן'];
export const PET_EMOJI=['','🐶','🐱','🐰','🐹','🦜','🐢','🐲','🦄'];
export const PCOL=['#c98b55','#8a5a3a','#f6f1e7','#3a3a46','#a9b0bd','#ffb35c','#8ed16f','#6fb8ff','#ff9ccb','#a98bff'];
// pc נשלח כמספר אחד: צבע + 10*תסרוקת + 100*צבע שיער
export const PHAIR=9;export const petCode=(c,h,hc)=>(c|0)+10*(h|0)+100*(hc|0);
const petDec=v=>{v=Math.max(0,v|0);return{c:v%10,h:Math.floor(v/10)%10,hc:Math.min(Math.floor(v/100),PAL.length-1)}};
// מרכז הראש ורדיוס: [y, z, רדיוס, כמה להרים מעל קרניים ואוזניים]
const PHEAD={1:[.58,.28,.205],2:[.56,.26,.19],3:[.5,.17,.175],4:[.33,.02,.235],5:[.64,.06,.15],6:[.3,.38,.13],7:[.64,.2,.18],8:[.84,.3,.15]};
function petHair(K,type,h,col){if(!h)return;const [y,z,r]=PHEAD[type],l=mix(col,'#ffffff',.3),d=mix(col,'#000000',.16),H=new Kit(),P=(a,c,sc,rot)=>H.add(G.s,c,a,rot||[0,0,0],sc),f=type===8?-.25:0;// יחידות: ראש ברדיוס 1
  const tuft=()=>{for(let i=0;i<5;i++)P([(i-2)*.3,.86-Math.abs(i-2)*.1,.5+f],i%2?l:col,[.24,.3,.2],[.5,0,(2-i)*.22])};
  if(h===1)tuft();
  if(h===2){H.add(G.t,'#ffffff',[0,1.02,.1],[Math.PI/2,0,0],[.24,.24,.5]);for(let i=0;i<5;i++){const a=(i-2)*.42;P([Math.sin(a)*.5,1.42+Math.cos(a)*.14,.1],i%2?l:col,[.15,.5,.15],[0,0,-a])}}
  if(h===3)for(const q of [1,-1]){P([q*.66,.86,.05],'#ffffff',.14);P([q*.92,1.02,.05],col,[.3,.34,.3]);P([q*1.18,.8,.05],l,[.2,.34,.2],[0,0,q*.5])}
  if(h===4)for(let i=0;i<6;i++){const a=-.75+i*.38;H.add(G.k,i%2?l:col,[0,Math.cos(a)*1.14,-Math.sin(a)*1.1],[-a,0,0],[.17,.72,.24])}
  if(h===5)for(let i=0;i<13;i++){const a=i*2.4,e=i/13,q=Math.sqrt(1-Math.pow(1-e*.55,2));P([Math.sin(a)*q*1.02,(1-e*.55)*1.03,Math.cos(a)*q*.95-.05],[col,l,d][i%3],.29)}
  if(h===6)for(const q of [1,-1]){for(let i=0;i<4;i++)P([q*(1.02+i*.05),.35-i*.36,.25],i%2?l:col,[.2,.22,.2],[0,0,q*(i%2?.4:-.4)]);P([q*1.18,-1.0,.25],'#ffffff',.13);P([q*1.18,-1.2,.25],d,[.14,.2,.14]);P([q*.45,.9,.3],col,[.5,.2,.4],[0,0,-q*.45])}
  if(h===7){for(const q of [1,-1]){P([q*.36,1.1,.25],col,[.36,.24,.16],[0,0,q*.45]);P([q*.36,1.1,.38],l,[.2,.11,.06],[0,0,q*.45])}P([0,1.08,.32],d,.16)}
  if(h===8)for(let i=0;i<18;i++){const a=i/18*6.283,q=i%2?1.2:1.08;P([Math.sin(a)*q,Math.cos(a)*q*.98,-.12],i%2?l:col,[.32,.34,.28])}
  if(h===9){tuft();P([.72,.82,.42+f],'#ff5d9e',.17);for(let j=0;j<5;j++){const b=j/5*6.283;P([.72+Math.sin(b)*.24,.82+Math.cos(b)*.24,.4+f],j%2?'#ffffff':'#ffe3f0',[.15,.15,.09])}}
  K.kit(H,[0,y,z],[type===1||type===2?-.05:0,0,0],r)}
export const buildPet=(t,c,low)=>withRes(low,()=>_pet(t,c));
function _pet(type,code){const {c:ci,h:ph,hc:phc}=petDec(code),c=PCOL[ci]||PCOL[0],l=mix(c,'#ffffff',.6),d=mix(c,'#000000',.3),K=new Kit(),A=new Kit(),B=new Kit(),L=new Kit();// גוף, רגליים א, רגליים ב, זנב
  const face=(y,z,w,s=.05)=>{for(const q of [1,-1]){K.add(G.s,INK,[q*w,y,z],[0,0,0],[s,s*1.2,s*.7]);K.add(G.sl,WHITE,[q*w+s*.3,y+s*.45,z+s*.5],[0,0,0],s*.3)}};
  const legs=(x,z,h,r,col=c)=>{A.add(G.s,col,[x,h/2-.01,z],[0,0,0],[r,h*.6,r]).add(G.s,col,[-x,h/2-.01,-z],[0,0,0],[r,h*.6,r]);B.add(G.s,col,[-x,h/2-.01,z],[0,0,0],[r,h*.6,r]).add(G.s,col,[x,h/2-.01,-z],[0,0,0],[r,h*.6,r])};
  if(type===1){K.add(G.s,c,[0,.34,-.06],[0,0,0],[.2,.2,.32]).add(G.s,c,[0,.58,.28],[0,0,0],[.21,.2,.2]).add(G.s,l,[0,.52,.44],[0,0,0],[.11,.09,.12]).add(G.s,INK,[0,.56,.55],[0,0,0],[.045,.035,.03]).add(G.s,l,[0,.27,.1],[0,0,0],[.14,.14,.16]);for(const q of [1,-1])K.add(G.s,d,[q*.2,.56,.25],[0,0,q*.25],[.06,.17,.1]);K.add(G.t,'#ff5a5f',[0,.45,.17],[1.1,0,0],[.15,.15,.15]).add(G.s,'#ff7a9a',[0,.45,.5],[.5,0,0],[.04,.06,.02]);face(.63,.44,.09);legs(.12,.14,.24,.07);L.add(G.s,c,[0,.12,-.08],[-.6,0,0],[.05,.17,.05])}
  if(type===2){K.add(G.s,c,[0,.32,-.04],[0,0,0],[.17,.18,.3]).add(G.s,c,[0,.56,.26],[0,0,0],[.21,.18,.18]).add(G.s,l,[0,.5,.4],[0,0,0],[.09,.06,.06]).add(G.s,'#ff7a9a',[0,.53,.45],[0,0,0],.022);for(const q of [1,-1]){K.add(G.k,c,[q*.13,.74,.24],[0,0,-q*.2],[.08,.16,.05]).add(G.k,'#ffb3c6',[q*.13,.73,.27],[0,0,-q*.2],[.045,.1,.03]);for(const w of [0,1])K.add(G.c,WHITE,[q*.17,.5+w*.04,.4],[0,0,Math.PI/2+q*(w?.15:-.1)],[.006,.2,.006])}for(const z of [-.18,-.05,.08])K.add(G.s,d,[0,.47,z],[0,0,0],[.1,.04,.035]);face(.6,.41,.09,.048);legs(.1,.15,.24,.055);L.add(G.s,c,[0,.2,-.06],[-.3,0,0],[.04,.26,.04]).add(G.s,d,[0,.43,-.13],[0,0,0],.05)}
  if(type===3){K.add(G.s,c,[0,.27,-.06],[0,0,0],[.2,.22,.26]).add(G.s,c,[0,.5,.17],[0,0,0],[.18,.17,.17]).add(G.s,'#ff8fab',[0,.49,.34],[0,0,0],.025).add(G.b,WHITE,[0,.41,.33],[0,0,0],[.05,.06,.02]);for(const q of [1,-1])K.add(G.s,c,[q*.08,.82,.12],[-.15,0,-q*.12],[.055,.24,.045]).add(G.s,'#ffb3c6',[q*.08,.82,.155],[-.15,0,-q*.12],[.03,.17,.03]);face(.54,.31,.08);legs(.1,.12,.16,.075);L.add(G.s,WHITE,[0,.02,-.02],[0,0,0],.09)}
  if(type===4){K.add(G.s,c,[0,.28,0],[0,0,0],[.24,.25,.26]).add(G.s,l,[0,.22,.1],[0,0,0],[.17,.17,.18]).add(G.s,'#ff8fab',[0,.34,.27],[0,0,0],.025);for(const q of [1,-1])K.add(G.s,c,[q*.16,.5,.03],[0,0,0],[.07,.07,.04]).add(G.s,'#ffb3c6',[q*.16,.5,.06],[0,0,0],[.04,.04,.02]).add(G.s,l,[q*.13,.28,.22],[0,0,0],.08);face(.39,.23,.09,.042);legs(.1,.09,.1,.055,'#ffb3c6');L.add(G.s,c,[0,0,0],[0,0,0],.05)}
  if(type===5){K.add(G.s,c,[0,.36,0],[.25,0,0],[.17,.25,.17]).add(G.s,c,[0,.64,.06],[0,0,0],.15).add(G.k,'#ffb13d',[0,.62,.25],[1.9,0,0],[.05,.14,.05]).add(G.s,l,[0,.34,.1],[.2,0,0],[.12,.18,.1]);for(let i=0;i<3;i++)K.add(G.s,['#ff6b6b','#ffcf4a','#4aa8ff'][i],[0,.82-i*.03,-i*.06],[-.4-i*.3,0,0],[.03,.1,.03]);face(.67,.18,.08,.035);A.add(G.s,d,[.18,.42,-.03],[0,0,.2],[.04,.17,.11]);B.add(G.s,d,[-.18,.42,-.03],[0,0,-.2],[.04,.17,.11]);K.add(G.c,'#ffb13d',[.06,.06,0],[0,0,0],[.018,.14,.018]).add(G.c,'#ffb13d',[-.06,.06,0],[0,0,0],[.018,.14,.018]);L.add(G.s,'#4aa8ff',[0,-.05,-.12],[.8,0,0],[.07,.03,.2])}
  if(type===6){K.add(G.half,d,[0,.16,-.03],[0,0,0],[.3,.28,.34]).add(G.c,c,[0,.15,-.03],[0,0,0],[.31,.06,.35]);for(let i=0;i<5;i++){const a=i/5*6.28;K.add(G.s,c,[Math.sin(a)*.17,.34,-.03+Math.cos(a)*.19],[0,0,0],[.07,.04,.07])}K.add(G.s,c,[0,.43,-.03],[0,0,0],[.08,.03,.08]).add(G.s,c,[0,.3,.38],[0,0,0],[.13,.12,.13]);face(.34,.48,.06,.032);legs(.2,.2,.13,.075);L.add(G.k,c,[0,-.05,-.05],[-1.8,0,0],[.04,.13,.04])}
  if(type===7){K.add(G.s,c,[0,.34,-.03],[0,0,0],[.2,.22,.28]).add(G.s,c,[0,.64,.2],[0,0,0],[.19,.17,.19]).add(G.s,c,[0,.58,.36],[0,0,0],[.12,.09,.1]).add(G.s,l,[0,.3,.1],[0,0,0],[.14,.17,.18]);for(const q of [1,-1])K.add(G.k,'#ffcf4a',[q*.1,.84,.14],[-.3,0,-q*.2],[.04,.15,.04]);for(let i=0;i<4;i++)K.add(G.k4,'#ff8a5c',[0,.62-i*.05,-.0-i*.1],[-.5,0,0],[.05,.13,.05]);face(.69,.34,.09,.045);legs(.12,.12,.2,.08);A.add(G.s,'#ff8a5c',[.3,.5,-.08],[0,-.3,-.7],[.05,.22,.14]);B.add(G.s,'#ff8a5c',[-.3,.5,-.08],[0,.3,.7],[.05,.22,.14]);L.add(G.k,c,[0,-.04,-.14],[-1.7,0,0],[.08,.34,.08])}
  if(type===8){K.add(G.s,c,[0,.46,-.06],[0,0,0],[.19,.2,.31]).add(G.s,c,[0,.66,.2],[.5,0,0],[.11,.24,.12]).add(G.s,c,[0,.84,.32],[.4,0,0],[.14,.14,.2]).add(G.s,l,[0,.78,.47],[0,0,0],[.1,.08,.08]).add(G.k,'#ffd34d',[0,1.08,.34],[.25,0,0],[.035,.24,.035]);['#ff7ac2','#ffb13d','#7bd66f','#4aa8ff','#a06bff'].forEach((x,i)=>{K.add(G.s,x,[0,.98-i*.1,.2-i*.06],[0,0,0],[.06,.09,.09])});for(const q of [1,-1])K.add(G.k,c,[q*.09,1,.27],[0,0,-q*.2],[.04,.11,.03]);face(.87,.44,.11,.042);legs(.1,.16,.34,.058);['#ff7ac2','#a06bff','#4aa8ff'].forEach((x,i)=>L.add(G.s,x,[(i-1)*.05,0,-.06],[-.5,0,(i-1)*.2],[.045,.2,.06]))}
  const tail={1:[.42,-.34],2:[.36,-.3],3:[.28,-.32],4:[.2,-.26],5:[.24,-.1],6:[.14,-.36],7:[.3,-.28],8:[.5,-.36]}[type]||[0,0];
  petHair(K,type,ph,PAL[phc]);
  return{body:K.build(),la:A.build(),lb:B.build(),tail:L.build(),tp:tail,H:({1:.85,2:.9,3:1.1,4:.6,5:.95,6:.5,7:1,8:1.3}[type]||.8)+(ph?.12:0)}}

const SH=new T.MeshBasicMaterial({color:'#1a0f3a',transparent:true,opacity:.2,depthWrite:false}),SG=new T.CircleGeometry(1,20).rotateX(-Math.PI/2);
const blob=r=>{const m=new T.Mesh(SG,SH);m.scale.setScalar(r);m.position.y=.045;m.renderOrder=1;return m};
const mesh=(g,shadow=true)=>{const m=new T.Mesh(g,MAT);m.castShadow=shadow;return m};
const ease=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
const angTo=(a,b,k,dt)=>{let d=(b-a+Math.PI*3)%(Math.PI*2)-Math.PI;return a+d*(1-Math.exp(-k*dt))};
export class Pet{constructor(type,ci,name='',low){this.type=type;this.name=name;this.g=new T.Group();const P=buildPet(type,ci,low);this.H=P.H;this.in=new T.Group();const b=blob(.36);b.position.y=.04;this.g.add(this.in,b);this.body=mesh(P.body);this.la=mesh(P.la,false);this.lb=mesh(P.lb,false);this.tail=mesh(P.tail,false);this.tail.position.set(0,P.tp[0],P.tp[1]);this.in.add(this.body,this.la,this.lb,this.tail);this.t=Math.random()*9;this.yaw=0;this.sp=0}
  update(dt,o,h,stop=1.15){this.t+=dt;const p=this.g.position,dx=o.x-p.x,dz=o.z-p.z,d=Math.hypot(dx,dz);if(d>9){p.set(o.x-.8,0,o.z-.5)}const want=d>stop?Math.min((d-stop+.15)*4.5,6.5):0;this.sp=ease(this.sp,want,9,dt);if(d>.02&&this.sp>.05){p.x+=dx/d*this.sp*dt;p.z+=dz/d*this.sp*dt;this.yaw=angTo(this.yaw,Math.atan2(dx,dz),10,dt)}
    p.y=ease(p.y,h?h(p.x,p.z):0,14,dt);this.g.rotation.y=this.yaw;const mv=Math.min(this.sp/3,1),w=this.t*13;const hop=(this.type===3||this.type===4)?Math.abs(Math.sin(w*.5))*.16*mv:Math.abs(Math.sin(w))*.04*mv;this.in.position.y=hop+(this.type===5?mv*(.35+Math.sin(w)*.06):0);
    if(this.type===5){const f=.25+Math.sin(this.t*(mv>.2?26:2))*(mv>.2?.7:.08);this.la.rotation.z=f*.5;this.lb.rotation.z=-f*.5}else if(this.type===7){this.la.rotation.x=Math.sin(w)*.35*mv;this.lb.rotation.x=-this.la.rotation.x}else{this.la.rotation.x=Math.sin(w)*.5*mv;this.lb.rotation.x=-Math.sin(w)*.5*mv}
    this.tail.rotation.y=Math.sin(this.t*(mv>.2?14:6))*.45;const br=1+Math.sin(this.t*2.4)*.018*(1-mv);this.body.scale.set(1,br,1)}
  dispose(){this.g.removeFromParent();for(const m of [this.body,this.la,this.lb,this.tail])m.geometry.dispose()}}

export class Mini{constructor(look,low){this.low=low;this.g=new T.Group();this.in=new T.Group();this.g.add(this.in,blob(.6));this.t=Math.random()*9;this.yaw=0;this.wantYaw=null;this.sp=0;this.em=null;this.emT=0;this.y=0;this.set(look)}
  set(look){if(this.P){for(const m of this.in.children.slice()){m.removeFromParent();m.geometry.dispose()}}const P=this.P=buildParts(look,this.low);this.look=look;this.H=P.H;
    this.body=mesh(P.body);this.eyes=mesh(P.eyes,false);P.eyes.translate(0,-P.eyeY,0);this.eyes.position.y=P.eyeY;this.aL=mesh(P.armL,false);this.aR=mesh(P.armR,look.d>0);this.aL.position.set(-P.ax,P.ay,0);this.aR.position.set(P.ax,P.ay,0);this.fL=mesh(P.foot,false);this.fR=new T.Mesh(P.foot,MAT);this.fL.position.set(-P.fx,.1,.05);this.fR.position.set(P.fx,.1,.05);this.in.add(this.body,this.eyes,this.aL,this.aR,this.fL,this.fR)}
  emote(k){this.em=k;this.emT=0}
  update(dt,speed=0,air=0){this.t+=dt;this.sp=ease(this.sp,speed,12,dt);const mv=Math.min(this.sp/3.2,1),w=this.t*11,s=Math.sin(w),I=this.in;
    let y=Math.abs(s)*.09*mv,rz=s*.07*mv,ry=0,sy=1+Math.sin(this.t*2.3)*.016*(1-mv),aL=s*.8*mv,aR=this.look.d?-.35:-s*.8*mv,zL=-.12-.06*Math.sin(this.t*2.3),zR=-zL,fl=s,fl2=-s,fm=mv;
    if(this.em){this.emT+=dt;const e=this.emT;
      if(this.em==='wave'){aR=0;zR=2.3+Math.sin(e*13)*.4;rz+=Math.sin(e*6)*.05;if(e>1.7)this.em=null}
      else if(this.em==='jump'){const k=(e/.55)%1;y+=Math.sin(k*Math.PI)*.75;sy*=1+.14*Math.sin(k*Math.PI*2);zL=-1.5;zR=1.5;if(e>1.1)this.em=null}
      else if(this.em==='dance'){const b=e*7;y+=Math.abs(Math.sin(b))*.16;rz+=Math.sin(b)*.2;ry=Math.sin(b*.5)*.9;zL=-1.3-Math.sin(b)*.8;zR=1.3-Math.sin(b)*.8;if(e>3.6)this.em=null}
      else if(this.em==='spin'){ry=e*9;y+=Math.sin(Math.min(e/1.4,1)*Math.PI)*.4;zL=-1.4;zR=1.4;if(e>1.4)this.em=null}
      else if(this.em==='sad'){sy*=.93;rz+=Math.sin(e*3)*.06;aL=-.2;if(e>2)this.em=null}}
    y+=air;if(air>.05){zL=-1.7;zR=1.7}
    I.position.y=y;I.rotation.set(0,ry,rz);I.scale.set(2-sy,sy,2-sy);
    this.aL.rotation.set(aL,0,zL);this.aR.rotation.set(aR,0,zR);
    this.fL.position.y=.1+Math.max(0,fl)*.13*fm;this.fL.position.z=.05+Math.cos(w)*.13*fm;this.fR.position.y=.1+Math.max(0,fl2)*.13*fm;this.fR.position.z=.05-Math.cos(w)*.13*fm;
    const bl=(this.t*.31)%1;this.eyes.scale.y=bl>.965?.12:1;
    if(this.wantYaw!=null)this.yaw=angTo(this.yaw,this.wantYaw,11,dt);this.g.rotation.y=this.yaw}
  dispose(){this.g.removeFromParent();for(const m of this.in.children)m.geometry.dispose()}}
