import * as T from 'three';
import {Mini,Pet,PAL,PARTS,KEYS,enc,dec,randLook,PETS,PET_EMOJI,PCOL,PHAIR,petCode} from './mini.js';
import {makeWorld,ground,PADS,TRAMPS,TH,setSpots,chest,itRing,HOUSES} from './world.js';
import {makeRoom,upRoom,encRoom,decRoom,buildItem,IT,CATN,MAXIT,SIZES,WALLC,FLOORC,WPAT,FPAT,SKYN} from './room.js';
import * as CH from './chat.js';
import {connect,denied} from './net.js';
import {PH,CATS,CMD,DIMS,cleanName,checkText,botCmd} from './data.js';
import {GAMES,ORDER,SPOTS} from './games.js';
import {rng,GT} from './geo.js';
import * as V from './voice.js';
import {tieBreak} from './chess.js';

// הגדרות החיבור (מפתח צד-לקוח, ההגנה היא בכללי האבטחה של מסד הנתונים)
const FB=window.MEMAD_FB||{apiKey:"AIzaSyD7sKuUAYOaeJZ2M5Ks--g-6fIpmHuo49Y",authDomain:"nba-quiz-edushow.firebaseapp.com",databaseURL:"https://nba-quiz-edushow-default-rtdb.europe-west1.firebasedatabase.app",projectId:"nba-quiz-edushow",appId:"1:611165713148:web:17052baac7c11c6e789d79"};
const DIM=window.MEMAD_DIM,D=DIMS[DIM],QS=new URLSearchParams(location.search),LOCAL=QS.get('net')==='local';
setSpots(SPOTS[DIM]);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],ui=$('#ui'),labels=$('#labels'),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('memad-'+DIM+'-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('memad-'+DIM+'-'+k,JSON.stringify(v))}catch(e){}}};
// קוד הכניסה: 6 ספרות שמקלידים פעם אחת. השרת בודק אותו, הוא לא כתוב בקוד האתר ולא בקישור
const PRACT=QS.has('practice'),okCode=c=>/^\d{6}$/.test(c);let CODE=mem.get('code','');if(!okCode(CODE))CODE='';if(location.hash)history.replaceState(null,'',location.pathname+location.search);
const join=c=>connect(FB,DIM+'-'+c,LOCAL);
const ST={name:mem.get('name',''),look:dec(mem.get('look','')),pet:mem.get('pet',{t:0,c:0,n:'',w:1}),room:upRoom(mem.get('room',{w:DIM==='h3'?0:5,f:0,i:DIM==='h3'?24:33}),DIM),friends:mem.get('friends',[]),snd:mem.get('snd',1)};
if(!mem.get('look',''))ST.look=randLook();
const petC=(o={})=>{const p={...ST.pet,...o};return petCode(p.c,p.h,p.hc)};
const save=()=>{mem.set('name',ST.name);mem.set('look',enc(ST.look));mem.set('pet',ST.pet);mem.set('room',ST.room);mem.set('friends',ST.friends.slice(-60));mem.set('snd',ST.snd)};
// תחילת המזהה קבועה לכל מכשיר, כדי שחסימה תישאר גם אחרי יציאה וכניסה
let DEV='';try{DEV=localStorage.getItem('memad-dev')||''}catch(e){}if(!/^[a-z0-9]{8}$/.test(DEV)){DEV=(Math.random().toString(36).slice(2)+'00000000').slice(0,8);try{localStorage.setItem('memad-dev',DEV)}catch(e){}}
const UID='u'+DEV+Math.random().toString(36).slice(2,6);
let BLK=mem.get('block',[]);const hidden={has:id=>BLK.some(b=>b.d===String(id).slice(0,9))};
function block(id,n){if(!hidden.has(id)){BLK.push({d:id.slice(0,9),n});mem.set('block',BLK)}}function unblock(d){BLK=BLK.filter(b=>b.d!==d);mem.set('block',BLK)}

// ---- צלילים והקראה ----
let AC;const wake=()=>{try{AC??=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}};addEventListener('pointerdown',wake,{passive:true});
function beep(notes,type='sine',v=.12,len=.13){if(!ST.snd||!AC)return;notes.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.085;o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+len+.02)})}
const SND={tap:()=>beep([620],'triangle',.07,.07),pop:()=>beep([520,780],'sine',.1),msg:()=>beep([880,1174],'sine',.09),win:()=>beep([523,659,784,1046],'triangle',.13,.22),pt:()=>beep([784,1046],'triangle',.11),lose:()=>beep([440,370],'sine',.07,.2),go:()=>beep([392,523,659,784,1046,1318],'sine',.09,.25),boing:()=>beep([300,520],'sine',.06,.1)};
function speak(t){if(!ST.snd||!D.voice||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/״/g,'').replace(/מ־/g,'מ '));u.lang='he-IL';u.rate=.92;const v=speechSynthesis.getVoices().find(v=>/^(he|iw)/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}

// ---- מנוע ----
{let ok=false;try{const c=document.createElement('canvas');ok=!!c.getContext('webgl2')}catch(e){}if(!ok){ui.innerHTML='<div class="sheet"><h2>הממד הוא בתלת ממד, והדפדפן הזה לא מצליח להציג אותו</h2><p class="sm">אפשר לנסות דפדפן אחר או מכשיר אחר.</p></div>';throw new Error('no webgl2')}}
const R=new T.WebGLRenderer({canvas:$('#c'),antialias:true,powerPreference:'high-performance'});R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.06;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const cam=new T.PerspectiveCamera(42,1,.1,160);let W=1,Hh=1,dpr=Math.min(devicePixelRatio||1,2);
const size=()=>{W=innerWidth;Hh=innerHeight;R.setPixelRatio(dpr);R.setSize(W,Hh,false);cam.aspect=W/Hh;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
const C={look:new T.Vector3(0,1,0),d:9,pitch:.5,yaw:0,ox:0,oy:0,tl:new T.Vector3(0,1,0),td:9,tp:.5,ty:0,snap:1};
function camera(dt){const k=C.snap?1:1-Math.exp(-4.5*dt);C.snap=0;C.look.lerp(C.tl,k);C.d+=(C.td-C.d)*k;C.pitch+=(C.tp-C.pitch)*k;C.yaw+=(C.ty-C.yaw)*k;
  const s=$('.sheet',ui);let ox=0,oy=0;if(s){const r=s.getBoundingClientRect();if(W>=820&&W>Hh||Hh<=480)ox=r.right/2;else oy=(Hh-s.offsetHeight>0?s.offsetHeight:0)/2}C.ox+=(ox-C.ox)*k;C.oy+=(oy-C.oy)*k;
  cam.setViewOffset(W,Hh,-C.ox,C.oy,W,Hh);const c=Math.cos(C.pitch);cam.position.set(C.look.x+Math.sin(C.yaw)*c*C.d,C.look.y+Math.sin(C.pitch)*C.d,C.look.z+Math.cos(C.yaw)*c*C.d);cam.lookAt(C.look)}
// תמונות קטנות של ממדונים
const TR=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});TR.setSize(144,144,false);TR.toneMapping=T.NeutralToneMapping;const TS=new T.Scene(),TC=new T.PerspectiveCamera(26,1,.1,30);TS.add(new T.HemisphereLight('#ffffff','#a99ad6',2.1));{const s=new T.DirectionalLight('#fff',2.1);s.position.set(2,4,5);TS.add(s)}
function shoot(obj,y,d,yaw=0){TS.add(obj);TC.position.set(Math.sin(yaw)*d,y+d*.12,Math.cos(yaw)*d);TC.lookAt(0,y,0);TR.render(TS,TC);obj.removeFromParent();return TR.domElement}
const faces={};function face(l){if(faces[l])return faces[l];const m=new Mini(dec(l),1);m.update(.016);const u=shoot(m.g,1.0,4.1,.22).toDataURL();m.dispose();return faces[l]=u}

// ---- מצב ----
let mode='',scene=null,world=null,home=null,net=null,practice=false,me=null,myPet=null,time=0,play=null,talk=null,invOpen=null,arrived=0,ents=new Map(),padAt=0;
const worldPos=new T.Vector3();
function label(cls,txt){const e=document.createElement('div');e.className='lb '+cls;e.innerHTML=`<b>${esc(txt)}</b>`;labels.append(e);return e}
function place(el,x,y,z,sc=1){worldPos.set(x,y,z).project(cam);const v=worldPos.z<1&&Math.abs(worldPos.x)<1.3&&Math.abs(worldPos.y)<1.3;el.style.display=v?'':'none';if(v){const px=(worldPos.x+1)/2*W,py=(1-worldPos.y)/2*Hh;el.style.transform=`translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-100%) scale(${sc.toFixed(2)})`;el.style.zIndex=Math.round((1-worldPos.z)*1e5)}}

// house = הבית שאני נמצאת בו עכשיו (שלי או של חבר). pad 30 אצל אחרים = בתוך בית
let house=null;const inH=e=>e.me?!!house:!!e.guest||e.r.pad===30,same=e=>house?(e.me||!!e.guest||e.r.pad===30&&!!house.pl[e.id]):!inH(e);
const doorOf=id=>{let h=0;for(const c of String(id).slice(0,9))h=(h*31+c.charCodeAt(0))>>>0;return HOUSES[h%HOUSES.length]};
class Ent{ // ממדון בעולם (אני, ילד אחר או דמות מחשב)
  constructor(id,r,o={}){this.id=id;this.bot=o.bot;this.me=o.me;this.r=r;this.mini=new Mini(dec(r.l),!o.me);this.pos=this.mini.g.position;this.pos.set(r.x||0,0,r.z||0);this.tg=new T.Vector3(r.tx??r.x??0,0,r.tz??r.z??0);this.sp=0;this.air=0;this.lb=label(o.me?'me':'',r.n);this.petSet(r);this.sk=r.s&&r.s.k;this.ek=r.e&&r.e.k;this.seen=performance.now();scene.add(this.mini.g)}
  petSet(r){const k=`${r.pt||0}.${r.pc||0}.${r.pn||''}`;if(k===this.pk)return;this.pk=k;if(this.pet){this.pet.dispose();this.pl?.remove();this.pet=null}if(r.pt){this.pet=new Pet(r.pt,r.pc,r.pn,!this.me);this.pet.g.position.set(this.pos.x-.9,0,this.pos.z-.4);scene.add(this.pet.g);this.pl=r.pn?label('pet',r.pn):null;this.v=undefined}}
  upd(r){const o=this.r;this.r=r;this.seen=performance.now();if(r.l!==o.l)this.mini.set(dec(r.l));if(r.n!==o.n)this.lb.firstChild.textContent=r.n;this.petSet(r);if(r.tx!=null&&(r.x!==o.x||r.z!==o.z||r.tx!==o.tx||r.tz!==o.tz)){this.tg.set(r.tx,0,r.tz);const was=o.pad===30,is=r.pad===30;if(was&&!is&&!house)this.fromHouse();else if(was!==is)this.pos.set(r.x,0,r.z);else if(!this.walk&&Math.hypot(r.x-this.pos.x,r.z-this.pos.z)>3.5)this.pos.set(r.x,0,r.z)}
    if(r.s&&r.s.k!==this.sk){this.sk=r.s.k;said(this,r.s)}if(r.e&&r.e.k!==this.ek){this.ek=r.e.k;if(r.e.i)this.mini.emote(r.e.i)}this.lb.classList.toggle('busy',!!r.b)}
  // אצל כל השאר, מי שנכנס לממד יוצא מהבית שלו
  fromHouse(){const d=doorOf(this.id);this.pos.set(d.x,0,d.z);this.mini.yaw=Math.atan2(-d.x,-d.z);this.walk=time+6;if(this.pet)this.pet.g.position.set(d.x+.5,0,d.z+.3)}
  bubble(i,t){const p=t?['✏️',t]:PH[i];if(!p)return;this.lb.querySelector('p')?.remove();const e=document.createElement('p');e.textContent=t||p[0]+' '+p[1];this.lb.prepend(e);clearTimeout(this.bt);this.bt=setTimeout(()=>e.remove(),5200)}
  tick(dt){const OUT=mode==='world'&&!inH(this),RM=OUT?null:house?house.room:home;const dx=this.tg.x-this.pos.x,dz=this.tg.z-this.pos.z,d=Math.hypot(dx,dz);let sp=0;if(d>.07){if(this.walk&&(time>this.walk||d<.5))this.walk=0;sp=Math.min(this.spd||(this.walk?6.4:OUT?4.6:3.1),d*5+.6);const st=Math.min(sp*dt,d);this.pos.x+=dx/d*st;this.pos.z+=dz/d*st;this.mini.wantYaw=Math.atan2(dx,dz)}else{if(this.mv&&this.me&&mode==='world')setTimeout(()=>sendPos(1),60);if(this.faceTo!=null)this.mini.wantYaw=this.faceTo}this.mv=d>.07;
    if(OUT)world.fix(this.pos);else if(RM&&!(this.me&&path.length)&&same(this))RM.fix(this.pos);if(this.me&&d>.07){this.stuck=(Math.hypot(this.pos.x-(this.lx??0),this.pos.z-(this.lz??0))<.006)?(this.stuck||0)+dt:0;this.lx=this.pos.x;this.lz=this.pos.z;if(this.stuck>.35){this.tg.copy(this.pos);this.stuck=0;sendPos(1)}}
    const gr=RM?RM.ground:ground;this.pos.y+=(gr(this.pos.x,this.pos.z)-this.pos.y)*(1-Math.exp(-16*dt));
    let air=0;if(OUT){const tr=TRAMPS.find(t=>Math.hypot(this.pos.x-t.x,this.pos.z-t.z)<t.r);if(tr){this.tt=(this.tt||0)+dt;const s=Math.abs(Math.sin(this.tt*3.6));air=.3+s*2.1;if(this.me&&s<.12&&this.tt-(this.tb||0)>.4){this.tb=this.tt;SND.boing()}}else this.tt=this.tb=0}
    this.mini.update(dt,sp,air);if(this.pet)this.petStep(dt,gr,OUT)}
  // החיה מחכה ליד הטרמפולינה, ואף פעם לא עומדת עליה
  petStep(dt,gr,OUT){const g=this.pet.g.position;let o=this.pos,stop=1.15;if(OUT){const t=TRAMPS.find(t=>Math.hypot(this.pos.x-t.x,this.pos.z-t.z)<t.r+.5);if(t){const dx=g.x-t.x,dz=g.z-t.z,d=Math.hypot(dx,dz)||1,R=t.r+.95;if(d>9)g.set(t.x+R,0,t.z+.4);o={x:t.x+dx/d*R,z:t.z+dz/d*R};stop=.25}}this.pet.update(dt,o,gr,stop);
    if(OUT)for(const t of TRAMPS){const dx=g.x-t.x,dz=g.z-t.z,d=Math.hypot(dx,dz),m=t.r+.7;if(d<m){g.x=t.x+(d?dx/d:1)*m;g.z=t.z+(d?dz/d:0)*m}}}
  tags(){const dist=cam.position.distanceTo(this.pos),s=Math.min(1.1,Math.max(.8,13/dist));const y=this.pos.y+this.mini.H+this.mini.in.position.y+.22;this.top=y;place(this.lb,this.pos.x,y,this.pos.z,s);if(this.pl){if(dist<15&&(this.me||mode==='home'||dist<13)){const g=this.pet.g.position;place(this.pl,g.x,g.y+this.pet.H+.12+this.pet.in.position.y,g.z,s)}else this.pl.style.display='none'}}
  vis(v){if(v===this.v)return;this.v=v;this.mini.g.visible=v;if(this.pet)this.pet.g.visible=v;this.lb.style.visibility=v?'':'hidden';if(this.pl)this.pl.style.visibility=v?'':'hidden'}
  drop(){this.mini.dispose();this.pet?.dispose();this.lb.remove();this.pl?.remove();clearTimeout(this.bt)}
}
const myRec=()=>({n:ST.name,l:enc(ST.look),pt:ST.pet.w?ST.pet.t:0,pc:petC(),pn:ST.pet.w&&ST.pet.t?ST.pet.n:''});
function clearEnts(){for(const e of ents.values())e.drop();ents.clear();$$('.lb',labels).forEach(e=>e.remove())}

// ---- לולאה ----
let last=performance.now(),slow=0,fps=0;
function loop(now){requestAnimationFrame(loop);const raw=(now-last)/1000;last=now;const dt=Math.min(raw,.05);time+=dt;
  if(raw<.5){slow+=(raw-slow)*.03;if(time-fps>4){fps=time;if(slow>.034){if(dpr>1){dpr=Math.max(1,dpr-.5);size()}else if(R.shadowMap.enabled){R.shadowMap.enabled=false;scene?.traverse(o=>{if(o.material)o.material.needsUpdate=true})}}}}
  if(!scene)return;if(mode==='world')tickWorld(dt);else tickHome(dt);for(const e of ents.values())e.tick(dt);GT.value=time;(mode!=='world'?home:house?house.room:world).update(time);
  if(mode==='world'&&!house){const s=scene.userData.sun;s.target.position.copy(C.look);s.position.set(C.look.x+7,14,C.look.z+8)}
  camera(dt);R.render(scene,cam);for(const e of ents.values())e.tags();if(mode==='world')for(const p of PADS)if(p.lb)if(party||house)p.lb.style.display='none';else if(play&&play.pl.includes(UID)&&onPad(me,p))p.lb.style.display='none';else place(p.lb,p.x,p.n>2?.9:2.05,p.n>2?p.z-p.r*.6:p.z-p.r,Math.min(1,15/cam.position.distanceTo(worldPos.set(p.x,0,p.z))))}

// ================= הבית =================
let path=[],onPath=null;
function startHome(design){closeAll();leaveWorld();mode='home';clearEnts();home?.dispose();home=makeRoom(DIM,ST.room);scene=home.scene;me=new Ent('me',{...myRec(),pt:ST.pet.t,pn:ST.pet.t?ST.pet.n:'',x:.3,z:.6},{me:1});me.mini.yaw=.15;me.faceTo=.15;ents.set('me',me);C.snap=1;ed=null;design?designUI():homeUI();watchHere()}
const roomFit=(R,k=1)=>fit((R.W+.5)*k);
function tickHome(){const des=$('.design',ui);if(path.length){const p=path[0];me.tg.set(p[0],0,p[1]);if(Math.hypot(me.pos.x-p[0],me.pos.z-p[1])<.25){path.shift();if(!path.length&&onPath){const f=onPath;onPath=null;f()}}C.tl.set(me.pos.x,me.pos.y+1,me.pos.z*.5+.4);C.td=fit(6);C.tp=.32;C.ty=.15}
  else if(des){const pet=des.dataset.tab==='pet';{C.tl.set(me.pos.x-(pet?.35:0),.92,me.pos.z);C.td=fit(pet?3.3:2.5,3.1);C.tp=.13;C.ty=0}me.faceTo=des.dataset.tab==='k'?Math.PI-.55:Math.sin(time*.7)*.35}
  else if(ed){C.tl.set(0,1.45,-.1);C.td=roomFit(home);C.tp=.42;C.ty=.24;ed.box?.update()}
  else{C.tl.set(.35,1.35,0);C.td=roomFit(home);C.tp=.34;C.ty=.16;if(Math.hypot(me.tg.x-me.pos.x,me.tg.z-me.pos.z)<.1)me.faceTo=.15}}
// מרחק מצלמה כך שרוחב w ייכנס למסך
function fit(w,min=0){const s=$('.sheet',ui),side=s&&(W>=820&&W>Hh||Hh<=480);const aw=side?W-s.getBoundingClientRect().right:W,ah=s&&!side?Hh-s.offsetHeight:Hh,t=Math.tan(cam.fov*Math.PI/360);return Math.max(w/2/(t*aw/Hh),(w*.62)/2/(t*ah/Hh),min)}
function topbar(r=''){return `<div class="top"><h1>${D.name}</h1><span class="sp"></span>${r}<button class="ic" data-a="snd" aria-label="צלילים">${ST.snd?'🔊':'🔇'}</button></div>`}
function homeUI(){ui.innerHTML=topbar('<span class="cnt" hidden></span>')+`<div class="homeb"><p class="here" role="status" hidden></p><button class="btn hot big" data-a="enter">להיכנס לממד ✨</button><div class="r"><button class="btn mint" data-a="host">🏠 לארח חברים</button><button class="btn pale" data-a="design">🎨 לעצב</button><button class="btn pale" data-a="pet">${ST.pet.t?PET_EMOJI[ST.pet.t]+' '+(ST.pet.w?'באה איתי':'נשארת בבית'):'🐾 להביא חיה'}</button><button class="btn pale" data-a="room">🛋️ החדר</button>${BLK.length?`<button class="btn pale" data-a="blocked">🙈 חסומים (${BLK.length})</button>`:''}</div></div>`;
  hereUI();if(ST.pet.t){const b=$('[data-a=pet]',ui);b.textContent=`${PET_EMOJI[ST.pet.t]} ${ST.pet.n||PETS[ST.pet.t]}`}}
const TABS=[['b','🫧','גוף',['b','p']],['e','👀','פנים',['e','m']],['r','💇','תסרוקת',['r']],['t','🐰','אוזניים',['t']],['w','👕','בגדים',['w']],['h','🧢','כובעים',['h']],['g','🕶️','משקפיים',['g']],['n','🎀','צוואר',['n']],['k','🎒','על הגב',['k']],['d','🎈','ביד',['d']],['pet','🐾','חיה',[]]];
let tab='b',tj=0;
function designUI(t){if(t)tab=t;const first=!ST.name;ui.innerHTML=topbar(`<span class="cnt" hidden></span><button class="ic" data-a="dice" aria-label="הפתעה">🎲</button>`)+`<div class="sheet design" data-tab="${tab}"><div class="field"><input id="nm" maxlength="12" autocomplete="off" placeholder="השם שלך (רק שם פרטי)" value="${esc(ST.name)}" aria-label="שם פרטי"><button class="btn mint" data-a="done">${first?'זה אני!':'סיימתי'}</button></div><div class="tabs">${TABS.map(x=>`<button data-tab="${x[0]}" class="${x[0]===tab?'on':''}">${x[1]} ${x[2]}</button>`).join('')}</div><div class="opts"></div></div>`;
  $('#nm').oninput=e=>{ST.name=cleanName(e.target.value);me.lb.firstChild.textContent=ST.name||'?';$('.field').classList.remove('bad');save()};hereUI();$('#nm').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};opts()}
const swc=c=>{const [x,g]=c.split('!');return'sw'+(g?' g'+g:'')},sws=c=>`--c:${c.split('!')[0]}`;
const colRow=(f,cur,pal=PAL)=>`<div class="strip">${[...pal.keys()].sort((a,b)=>pal[b].includes('!')-pal[a].includes('!')||a-b).map(i=>[pal[i],i]).map(([c,i])=>`<button class="${swc(c)} ${i===cur?'on':''}" style="${sws(c)}" data-f="${f}" data-i="${i}" aria-label="צבע ${i+1}"></button>`).join('')}</div>`;
function opts(keep){const o=$('.opts',ui);if(!o)return;const sc=keep?$$('.strip',o).map(s=>s.scrollLeft):[];const sy=keep?o.scrollTop:0;const tb=TABS.find(x=>x[0]===tab);let h='';
  if(tab==='pet'){h=`<div class="strip">${PETS.map((p,i)=>`<button class="op ${i===ST.pet.t?'on':''}" data-pet="${i}"><div>${i?PET_EMOJI[i]:'✖️'}<span>${i?p:'בלי חיה'}</span></div></button>`).join('')}</div>`;if(ST.pet.t)h+=colRow('petc',ST.pet.c,PCOL)+`<p class="sm">💇 תסרוקת לחיה</p><div class="strip">${Array.from({length:PHAIR+1},(_,i)=>`<button class="op ${(ST.pet.h|0)===i?'on':''}" data-ph="${i}" aria-label="תסרוקת ${i}"><canvas width="144" height="144"></canvas></button>`).join('')}</div>`+(ST.pet.h?colRow('phc',ST.pet.hc|0):'')+`<div class="field"><input id="pn" maxlength="10" autocomplete="off" placeholder="איך קוראים לחיה?" value="${esc(ST.pet.n)}" aria-label="שם החיה"></div><button class="btn ${ST.pet.w?'mint':'pale'}" data-a="petgo">${ST.pet.w?'✓ באים יחד לממד':'החיה מחכה בבית'}</button>`}
  else for(const f of tb[3]){h+=`<div class="strip">${Array.from({length:PARTS[f].n},(_,i)=>f==='t'&&i>4&&i<8&&ST.look.t!==i?'':`<button class="op ${ST.look[f]===i?'on':''}" data-f="${f}" data-i="${i}" aria-label="אפשרות ${i+1}"><canvas width="144" height="144"></canvas></button>`).join('')}</div>`;if(f==='b')h+=colRow('c',ST.look.c);const cf=PARTS[f].c;if(cf&&ST.look[f])h+=colRow(cf,ST.look[cf])}
  o.innerHTML=h;$$('.strip',o).forEach((s,i)=>s.scrollLeft=sc[i]||0);o.scrollTop=sy;
  const pn=$('#pn');if(pn)pn.oninput=()=>{ST.pet.n=cleanName(pn.value).slice(0,10);save();petHome()};
  const job=++tj,cs=$$('canvas',o).map(c=>[c,c.parentNode.dataset]);(function nx(){if(job!==tj||!cs.length)return;const [c,d]=cs.shift();if(d.ph!==undefined){const q=new Pet(ST.pet.t,petC({h:+d.ph}),'',1);q.update(.016,{x:0,z:.1});q.g.rotation.y=.5;c.getContext('2d').drawImage(shoot(q.g,q.H*.52,1.55+q.H*1.55),0,0);q.dispose();return void requestAnimationFrame(nx)}const l={...ST.look,[d.f]:+d.i};if(d.f==='t'||d.f==='r')l.h=0;if(d.f==='e')l.g=0;const m=new Mini(l,1);m.update(.016);const F={e:[1,2.5],m:[.85,2.3],g:[1,2.7],h:[1.15,3.5],t:[1.1,3.6],r:[1.02,3.5,.55],n:[.8,2.9],k:[.85,3.8,2.6],d:[.95,4]}[d.f]||[.85,3.7];c.getContext('2d').drawImage(shoot(m.g,...F),0,0);m.dispose();requestAnimationFrame(nx)})()}
function petHome(){me.petSet({pt:ST.pet.t,pc:petC(),pn:ST.pet.t?ST.pet.n:''});}
function refresh(){me.mini.set(ST.look);save()}

// ================= מי בממד עכשיו (רואים גם מהחדר) =================
const here=new Map(),gone={};let hereOff=null,hereOn=0;
async function watchHere(){if(hereOff||hereOn||!CODE||PRACT)return;hereOn=1;try{const b=await join(CODE);if(mode!=='home'){hereOn=0;return}here.clear();let first=1;setTimeout(()=>{first=0},1500);
  hereOff=b.child('players',(k,v)=>{if(k===UID||!v||!v.n)return;here.set(k,{n:v.n,l:v.l,s:performance.now()});hereUI();if(!first)arrivedMsg(v)},(k,v)=>{const h=here.get(k);if(h&&v){h.s=performance.now();if(v.n)h.n=v.n}else if(v&&v.n&&k!==UID){here.set(k,{n:v.n,l:v.l,s:performance.now()});hereUI()}},k=>{const h=here.get(k);if(h)gone[h.n]=performance.now();here.delete(k);hereUI()});hereUI()}catch(e){if(denied(e)){CODE='';mem.set('code','');if(mode==='home'){hereOn=0;return startGate('הקוד התחלף. מה הקוד החדש?')}}}hereOn=0}
function unwatchHere(){hereOff?.();hereOff=null}
setInterval(()=>{if(mode!=='home'||!hereOff||document.hidden)return;const n=performance.now();let c=0;for(const [k,h] of here)if(n-h.s>80000){here.delete(k);c=1}if(c)hereUI()},10000);
function hereUI(){if(mode!=='home')return;const n=here.size,c=$('.cnt',ui),h=$('.here',ui);if(c){c.hidden=!hereOff;c.textContent='👥 '+n}
  if(h){h.hidden=!hereOff;const a=[...here.values()].map(x=>esc(x.n));h.innerHTML=!n?'אין כרגע ילדים בממד. אפשר להיכנס ראשונים!':`<b>${n===1?'ילד אחד בממד עכשיו':n+' ילדים בממד עכשיו'}</b><br>${a.slice(0,4).join(', ')}${n>4?` ועוד ${n-4}`:''}`}}
function arrivedMsg(v){if(performance.now()-(gone[v.n]||-1e9)<20000||play||talk||$('.gate',ui)||$('.inv',ui))return;SND.msg();toast(`<img src="${face(v.l)}" alt=""><div><b>${esc(v.n)}</b> בממד עכשיו!</div>`,3000)}

// ================= קוד כניסה =================
let pin='',gateBusy=0,tries=0;
function startGate(msg){startHome();pin='';gateUI(msg)}
function gateUI(msg,bad){const d=DIM==='h3'?'הכיתה':'הגן';ui.innerHTML=topbar()+`<div class="sheet gate"><h2>${msg||`מה הקוד של ${d}?`}</h2><div class="pin ${bad?'bad':''}" dir="ltr" role="status" aria-label="הוקלדו ${pin.length} ספרות מתוך 6">${[0,1,2,3,4,5].map(i=>`<i class="${i<pin.length?'f':''}">${pin[i]||''}</i>`).join('')}</div><div class="pad" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<span></span><button data-k="0">0</button><button data-k="x" aria-label="מחיקה">⌫</button></div></div>`}
async function gateKey(k){if(gateBusy||!$('.gate',ui))return;if(k==='x')pin=pin.slice(0,-1);else if(pin.length<6)pin+=k;SND.tap();gateUI();if(pin.length<6)return;
  gateBusy=1;gateUI('בודקים…');let er=null;try{await join(pin)}catch(e){er=e}
  if(!er){CODE=pin;mem.set('code',pin);tries=0;gateBusy=0;pin='';SND.win();me.mini.emote('dance');ST.name?homeUI():designUI();watchHere();return}
  const no=denied(er);if(!no)console.warn('memad: gate',er.message);if(no)tries++;pin='';SND.lose();me.mini.emote('sad');const m=no?'הקוד לא נכון. ננסה שוב?':'אין חיבור. בודקים את האינטרנט ומנסים שוב.';gateUI(m,1);speak(m);if(no&&tries>=5){await wait(15000);tries=3;if($('.gate',ui))gateUI()}gateBusy=0}
addEventListener('keydown',e=>{if($('.gate',ui)){if(/^\d$/.test(e.key))gateKey(e.key);else if(e.key==='Backspace')gateKey('x')}});

// ================= כניסה לממד =================
const fade=$('#fade');const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function enter(host){if(!ST.name)return needName();ui.innerHTML=topbar();SND.go();me.petSet(myRec());const con=startNet();if(!host){path=home.path.map(p=>p.slice());await new Promise(r=>{onPath=r;setTimeout(r,6500)})}fade.textContent='';fade.style.background=DIM==='h3'?'#d9ccff':'#ffe9b8';fade.classList.add('on');await wait(430);fade.textContent='נכנסים…';await con;path=[];onPath=null;if(!net&&!practice)startGate('הקוד התחלף. מה הקוד החדש?');else{startWorld();if(host)await enterHouse(UID,encRoom(ST.room),1)}await wait(200);fade.textContent='';fade.classList.remove('on')}
function needName(){designUI('b');$('.field').classList.add('bad');$('#nm').focus();speak('איך קוראים לך?')}
async function startNet(){practice=false;net=null;if(PRACT){practice=true;return}try{net=await join(CODE)}catch(e){if(denied(e)){CODE='';mem.set('code','');return}console.warn('memad: offline',e&&e.message);practice=true}}
const offs=[];
function startWorld(){closeAll();mode='world';clearEnts();home?.dispose();home=null;world??=makeWorld(DIM);scene=world.scene;const r={...myRec(),x:0,z:-15,tx:(Math.random()-.5)*4,tz:-6.2+Math.random(),b:0,pad:0};me=new Ent(UID,r,{me:1});me.mini.yaw=0;ents.set(UID,me);arrived=time;for(const p of PADS){p.lb=label('pad','');p.txt=''}
  C.snap=1;C.zoom=C.zoom||1;C.tl.set(0,1,-9);tickWorld(0);worldUI();SND.pop();
  if(net){away=0;const put=rejoin=()=>{if(!net)return;const old=mem.get('mine',[]);for(const u of old)if(u!==UID)net.remove('players/'+u);mem.set('mine',[UID]);net.disc('players/'+UID);net.set('players/'+UID,{...me.r,x:+me.pos.x.toFixed(2),z:+me.pos.z.toFixed(2)}).then(()=>{const b=net;if(!b)return;if(!canVoice)b.set('voice/'+UID,{k:'0',a:''}).then(()=>{canVoice=true;b.remove('voice/'+UID);if(net===b&&!b.vo){b.vo=1;listenV(b)}}).catch(()=>{});else if(!b.vo){b.vo=1;listenV(b)}return canWrite||b.set('players/'+UID+'/s',{i:-1,k:'0',t:'·'}).then(()=>{canWrite=true})}).catch(()=>{})};offs.push(net.conn(on=>{for(const e of ents.values())e.seen=performance.now();if(on&&mode==='world'&&!away)put()}));
    offs.push(net.child('players',(k,v)=>{if(k!==UID&&v&&v.n&&!ents.has(k)&&mode==='world'&&ents.size<48){const e=new Ent(k,v);ents.set(k,e);count();if(time-arrived>3){if(v.pad!==30)e.fromHouse();arrivedMsg(v)}}},(k,v)=>{if(k!==UID&&v&&v.n){const e=ents.get(k);e?e.upd(v):ents.set(k,new Ent(k,v))}},k=>{if(k!==UID&&ents.get(k))gone[ents.get(k).r.n]=performance.now();if(k===UID){if(!away&&!document.hidden)setTimeout(()=>{if(mode==='world'&&!away)put()},600);return}const e=ents.get(k);if(e){e.drop();ents.delete(k);count();if(talk===k)closeAll()}}));
    offs.push(net.child('inv/'+UID,(k,v)=>invited(k,v),()=>{},()=>{if(invOpen){invOpen=null;$('.inv')?.remove()}}));net.disc('inv/'+UID);net.once('games').then(g=>{for(const k in g||{})if(!(g[k].c>Date.now()-3*36e5))net.remove('games/'+k)}).catch(()=>{})}
  tourWatch();
  unwatchHere(); // רק אחרי שההאזנה בממד כבר פועלת, כדי לא לנתק ולחבר
  const list=practice?[...ROBOTS,...D.bots.slice(0,3).map(n=>({n}))]:ROBOTS;list.forEach((o,i)=>{const L=o.l?{...dec(''),...o.l}:randLook(),a=i*2.3+1,pt=o.l?0:1+i%8;const e=new Ent('z'+i,{n:o.n,l:enc(L),x:Math.sin(a)*5,z:Math.cos(a)*4+2,pt,pc:i%PCOL.length,pn:''},{bot:1});e.nx=time+1+i;ents.set('z'+i,e)});
  count();if(practice)toast(`<p class="sm">${PRACT?'זה ממד לאימון.':'אין כרגע חיבור לחברים.'} בינתיים משחקים עם ממדונים של המחשב.</p>`,7000)}
function leaveWorld(){if(mode!=='world')return;if(house)leaveHouse(1);if(play)endPlay(true);if(party)endParty();if(rec?.r)rec.r.stop();rec=null;vplay?.stop?.();if(net&&canVoice)net.remove('voice/'+UID);offs.splice(0).forEach(f=>f&&f());if(net){net.undisc('players/'+UID);net.remove('players/'+UID);net.remove('inv/'+UID)}net=null;talk=null;PADS.forEach(p=>p.lb=null)}
// נוכחות: מי שסגר, עבר לאפליקציה אחרת או התנתק – הדמות שלו יוצאת מהממד
let away=0,rejoin=null,awayT=null,beat=0;
function goAway(){if(mode!=='world'||!net||away)return;if(play)endPlay(true);if(house)leaveHouse();if(party)endParty();away=1;net.remove('players/'+UID);net.remove('inv/'+UID)}
function comeBack(){clearTimeout(awayT);for(const e of ents.values())e.seen=performance.now();if(away){away=0;if(mode==='world'&&net)rejoin?.()}}
addEventListener('pagehide',goAway);addEventListener('pageshow',e=>{if(e.persisted)comeBack()});
document.addEventListener('visibilitychange',()=>{clearTimeout(awayT);if(document.hidden)awayT=setTimeout(goAway,12000);else comeBack()});
setInterval(()=>{const n=performance.now(),gap=n-beat;beat=n;if(mode!=='world'||!net||away||document.hidden)return;upd({e:{i:'',k:Math.random().toString(36).slice(2,6)}});
  for(const e of [...ents.values()]){if(e.me||e.bot)continue;if(gap>32000)e.seen=n;else if(n-(e.seen||n)>75000)net.remove('players/'+e.id)}},20000);
async function goHome(){if(mode!=='world'||fade.classList.contains('on'))return;fade.classList.add('on');await wait(400);startHome();await wait(120);fade.classList.remove('on')}
const upd=o=>{Object.assign(me.r,o);if(!away)net?.update('players/'+UID,o).catch(()=>{})};
let lastPos=0,posT=null;function sendPos(force){const n=performance.now();clearTimeout(posT);if(!force&&n-lastPos<330){posT=setTimeout(()=>sendPos(1),340);return}lastPos=n;if(mode==='world')upd({x:+me.pos.x.toFixed(2),z:+me.pos.z.toFixed(2),tx:+me.tg.x.toFixed(2),tz:+me.tg.z.toFixed(2)})}
function go(x,z){if(play&&play.st==='play')return;const v={x,z};(house?house.room:world).fix(v);me.tg.set(v.x,0,v.z);me.faceTo=null;sendPos()}
const people=()=>[...ents.values()].filter(e=>!hidden.has(e.id)&&same(e));
function count(){const c=$('.cnt');if(c)c.textContent=practice?'🤖 אימון':'👥 '+[...ents.values()].filter(e=>!e.bot).length}
let trying=0;setInterval(async()=>{if(!practice||PRACT||!CODE||mode!=='world'||play||talk||trying||document.hidden)return;trying=1;try{const b=await join(CODE);if(practice&&mode==='world'&&!play&&!talk&&!house){practice=false;net=b;startWorld();toast('<p class="sm">התחברנו! עכשיו רואים את כולם.</p>')}}catch(e){if(denied(e)){CODE='';mem.set('code','');goHome().then(()=>startGate('הקוד התחלף. מה הקוד החדש?'))}}trying=0},15000);
function worldUI(){ui.innerHTML=topbar(`<span class="cnt"></span>`).replace('<h1>',`<button class="ic" data-a="home" aria-label="הביתה">🏠</button><h1>`)+`<div class="ems" hidden>${[['wave','👋','נפנוף'],['jump','🦘','קפיצה'],['dance','🕺','ריקוד'],['spin','🌀','סיבוב']].map(([k,e,n])=>`<button class="ic" data-em="${k}" aria-label="${n}">${e}</button>`).join('')}</div><div class="dock"><button class="ic" data-a="ems" aria-label="תנועות">🕺</button><button class="ic" data-a="sayall" aria-label="לדבר">💬</button><button class="ic" data-a="games" aria-label="משחקים לכולם">🎮</button></div>`;count()}

const keys={};addEventListener('keydown',e=>{if(e.target.tagName!=='INPUT')keys[e.key]=1});addEventListener('keyup',e=>{delete keys[e.key]});addEventListener('blur',()=>{for(const k in keys)delete keys[k]});
let hold=null;
function tickWorld(dt){const kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),kz=(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);if((kx||kz)&&!talk){const l=Math.hypot(kx,kz);go(me.pos.x+kx/l*1.6,me.pos.z+kz/l*1.6)}
  else if(hold&&hold.move){const p=pick(hold.x,hold.y);if(p)go(p.x,p.z)}
  const base=fit(W<Hh?8.2:13,10.5);
  let near=false;const other=play?people().filter(e=>play.pl.includes(e.id)):talk&&ents.get(talk)?[me,ents.get(talk)]:null;
  if(other&&other.length>1){let x=0,z=0;other.forEach(e=>{x+=e.pos.x/other.length;z+=e.pos.z/other.length});C.tl.set(x,1.3,z);C.td=fit(other.length>2?6.6:4.6,6);near=z<1&&Math.abs(x)<5;C.tp=.3;for(const e of other)e.faceTo=other.length>2?Math.atan2(x-e.pos.x,z-e.pos.z)*.5:Math.atan2(x-e.pos.x,z-e.pos.z+.9)}
  else if(house){const k=Math.max(0,Math.min(1,(1-C.zoom)*2.6));C.tl.set(.1+(me.pos.x-.1)*k,1.35-k*.25,me.pos.z*k);C.td=roomFit(house.room)*Math.min(C.zoom,1.15);C.tp=.4;C.ty=.18}
  else{C.tl.set(me.pos.x*.94,1+me.pos.y*.6,me.pos.z-.6);C.td=base*C.zoom;C.tp=.62}
  if(!house)C.ty=0;
  world.mid(!near);for(const e of ents.values()){const sc=house&&same(e)?house.room.scene:world.scene;if(e.mini.g.parent!==sc)sc.add(e.mini.g);if(e.pet&&e.pet.g.parent!==sc)sc.add(e.pet.g);const cover=other&&other.length>1&&!other.includes(e)&&e.pos.z>C.tl.z+.6&&e.pos.z<C.tl.z+C.td&&Math.abs(e.pos.x-C.tl.x)<4;e.vis(!cover&&!hidden.has(e.id)&&same(e))}
  if(house)return tickHouse(dt);
  if(me.pos.z<-14.5&&me.tg.z<-14.5&&Math.abs(me.pos.x)<1.4&&time-arrived>4)goHome();
  if(party)partyTick(dt);else bots(dt);if(!party&&time-padAt>.3){padAt=time;pads()}}

function listenV(b){b.disc('voice/'+UID);offs.push(b.val('voice/'+UID,voiceIn))}
// ---- דמויות מחשב ----
const ROBOTS=[{n:'רובי 🤖',l:{b:2,c:13,t:3,tc:0,e:0,m:0,p:4,pc:2}},{n:'רובינה 🤖',l:{b:0,c:13,e:0,m:0,h:0,w:5,wc:10,n:3,nc:9,r:12,rc:9}},{n:'גיזמו 🤖',l:{b:4,c:13,t:3,tc:5,e:3,m:2,n:2,nc:6}}];
// בקשה מרובוט: לבוא אחריי, לטרמפולינה או לנקודת משחק. מחזיר לאן ללכת
function askBot(e,i,walk){if(!e||e.busy||house&&i!==35)return;const spot=p=>{const n=[...ents.values()].filter(x=>x.bot&&x.goal&&x.goal.p===p).length,a=n*2.1+.6;e.goal={p,x:p.x+Math.sin(a)*p.r*.45,z:p.z+Math.cos(a)*p.r*.45,t:time+30};e.follow=0;if(walk)go(p.x-p.r*.4,p.z+.2)};
  if(i===35){e.goal=null;e.follow=time+40}else if(i===36){const t=TRAMPS.slice().sort((a,b)=>Math.hypot(a.x-me.pos.x,a.z-me.pos.z)-Math.hypot(b.x-me.pos.x,b.z-me.pos.z))[0];e.follow=0;e.goal={x:t.x+.5,z:t.z,t:time+14};if(walk)go(t.x-.5,t.z)}
  else if(i===37||i===38)spot(PADS.find(p=>p.id===i-34));else if(CMD[i]){const p=PADS.find(p=>p.g===CMD[i]);if(p)spot(p);else if(ORDER[DIM].includes(CMD[i])){e.goal={x:me.pos.x+1.7,z:me.pos.z,t:time+6};setTimeout(()=>{if(!play&&!party&&!e.busy&&mode==='world')begin(CMD[i],[me,e])},1800)}else return false}
  else if(i===14)spot(PADS.filter(p=>p.n===2).sort((a,b)=>Math.hypot(a.x-me.pos.x,a.z-me.pos.z)-Math.hypot(b.x-me.pos.x,b.z-me.pos.z))[0]);else return false;
  return true}
function botSay(e,i,to){e.r.s={i,to,k:Math.random()};said(e,e.r.s)}
// הרובוט עונה לעניין (chat.js). r = תשובות שמתאימות למה שהוא אמר
const botIx=e=>+e.id.slice(1)||0,botNm=e=>e.r.n.replace(' 🤖','');
function botTalk(e,o,to){if(!o||!o.t)return;e.r.s={i:-1,t:o.t,to,k:Math.random(),own:1,r:o.r};said(e,e.r.s);if(o.cmd){const c=o.cmd;setTimeout(()=>{if(ents.get(e.id)===e&&!play&&!party&&!house&&askBot(e,c,1)&&talk===e.id)closeAll()},1900)}}
function bots(){for(const e of ents.values())if(e.spd)e.spd=0;const all=[...ents.values()].filter(e=>e.bot),free=all.filter(e=>!e.busy&&!e.guest&&talk!==e.id);
  // ילד שעומד לבד בנקודת משחק: אחרי כמה שניות רובוטים באים להשלים
  const P=PADS.find(p=>p.id===me.r.pad);if(!P||play)me.pt0=time;else if(time-(me.pt0??time)>(practice?.6:3)){const inn=people().filter(x=>x.me||(x.bot?x.goal&&x.goal.p===P:x.r.pad===P.id&&!x.r.b)).length;let need=P.n-inn;for(const e of free)if(need>0&&!(e.goal&&e.goal.p===P)){askBot(e,0);const k=P.n-need;e.goal={p:P,x:P.x+Math.cos(k*2.1)*P.r*.5,z:P.z+Math.sin(k*2.1)*P.r*.4,t:time+20};e.follow=0;need--}}
  for(const e of all){if(e.busy||e.guest)continue;if(e.goal&&time>e.goal.t)e.goal=null;if(e.follow&&time>e.follow)e.follow=0;
    if(e.goal){e.tg.set(e.goal.x,0,e.goal.z);e.faceTo=null;e.nx=time+2;continue}
    if(e.follow){const dx=e.pos.x-me.pos.x,dz=e.pos.z-me.pos.z,d=Math.hypot(dx,dz)||1;if(d>1.7)e.tg.set(me.pos.x+dx/d*1.45,0,me.pos.z+dz/d*1.45);e.nx=time+2;continue}
    if(time<e.nx||talk===e.id)continue;e.nx=time+3.5+Math.random()*6;e.faceTo=null;const q=Math.random();
    if(q<.16)e.mini.emote(['wave','jump','dance','spin'][Math.random()*4|0]);else if(q<.3){const near=Math.hypot(e.pos.x-me.pos.x,e.pos.z-me.pos.z)<5&&!play;const w=CH.idle(botIx(e),{near,name:ST.name,pet:me.pet,petn:me.r.pn});if(w)botTalk(e,{t:w})}else if(q<.38){const t=TRAMPS[Math.random()*2|0];e.tg.set(t.x,0,t.z);const w=CH.idle(botIx(e),{go:'טרמפולינה'});if(w)botTalk(e,{t:w})}else{const v={x:(Math.random()-.5)*20,z:(Math.random()-.4)*12};world.fix(v);if(!PADS.some(p=>Math.hypot(v.x-p.x,v.z-p.z)<p.r+.4))e.tg.set(v.x,0,v.z)}}}

// ---- עיגולי "יוצא 1" ----
const onPad=(e,p)=>Math.hypot(e.pos.x-p.x,e.pos.z-p.z)<p.r*.95;
function pads(){const mine=PADS.find(p=>onPad(me,p)),id=mine&&!play?mine.id:0;if(me.r.pad!==id)upd({pad:id});
  for(const p of PADS){const on=people().filter(e=>!e.r.b&&!e.busy&&onPad(e,p)&&(e.me?!play:e.bot?e.goal&&e.goal.p===p:e.r.pad===p.id)).sort((a,b)=>a.id<b.id?-1:1),hum=on.filter(e=>!e.bot).length;
    const nm=p.n>2?`מ־${p.n} יוצא 1`:`${GAMES[p.g].icon} ${GAMES[p.g].name}`,t=nm+(on.length?`  ${Math.min(on.length,p.n)}/${p.n}`:'');if(p.txt!==t&&p.lb){p.txt=t;p.lb.firstChild.textContent=t}
    if(hum&&on.length>=p.n&&on[0]===me&&!play){p.w=(p.w||0)+1;if(p.w>(p.n>2?4:2)){p.w=0;begin(p.g,on.slice(0,p.n),true)}}else p.w=0}}

// ================= משחקים לכולם: תופסת וחפש את המטמון =================
// מי שמשתתף מסומן ב-pad: 20 תופסת, 21 מטמון
const PT={20:['🏃','תופסת','אחד תופס וכולם בורחים'],21:['💎','חפש את המטמון','מחפשים תיבות מוסתרות. קר, חם, רותח!']};let party=null;
const partyOf=k=>people().filter(e=>!e.me&&!e.bot&&e.r.pad===k);
function partyMenu(){if(play||party||house)return;SND.tap();closeAll();sheet(`<div class="hd"><div><h2>משחקים לכולם</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="opts">${[20,21].map(k=>{const n=partyOf(k).length;return`<button class="pty" data-p="${k}"><b>${PT[k][0]}</b><span><strong>${PT[k][1]}</strong><small>${n?`${n} משחקים עכשיו, אפשר להצטרף`:PT[k][2]}</small></span></button>`}).join('')}${DIM==='h3'?`<button class="pty" data-a="tour"><b>♟️</b><span><strong>טורניר שחמט</strong><small>${tour&&!tourOver()?(tour.st==='play'?'יש טורניר עכשיו, אפשר להציץ':`${Object.keys(tour.pl||{}).length} כבר נרשמו`):'אחד נגד השני, עד הגביע'}</small></span></button>`:''}</div>`,'talk')}
function startParty(k){if(play||party||house||mode!=='world')return;if(tour&&tour.st==='play'&&!tourOver()&&mySlot()>=0){toast('<p class="sm">יש לך טורניר שחמט. עוד רגע תורך!</p>');return}closeAll();$('.inv')?.remove();const st=net?{set:(p,v)=>net.set('games/'+k+'x/'+p,v).catch(()=>{}),on:f=>net.val('games/'+k+'x',f),all:v=>net.set('games/'+k+'x',v).catch(()=>{}),del:()=>net.remove('games/'+k+'x')}:{...localStore(),all(v){this.set('root',v)},del(){}};
  party={k,st,d:null,t0:time,free:time,best:0,boxes:[],ring:null,chk:0,beep:0,ready:0};upd({pad:k});party.off=st.on(d=>{if(!party)return;const v=net?d:d&&d.root?{...d.root,pl:{...(d.root.pl||{}),...(d.pl||{})}}:null;const first=!party.ready;party.ready=1;onParty(v,first)});
  for(const e of ents.values())if(e.bot){e.goal=null;e.follow=0}
  const h=document.createElement('div');h.className='phud';h.innerHTML=`<b class="pi">${PT[k][0]}</b><div class="pt"></div><button class="x" data-a="pout" aria-label="יציאה מהמשחק">✕</button>`;ui.append(h);SND.go();speak(PT[k][1]+'. '+PT[k][2]);if(net&&!partyOf(k).length)upd({s:{i:k===20?90:91,k:Math.random().toString(36).slice(2,7)}})}
function endParty(quiet){const p=party;if(!p)return;party=null;p.off&&p.off();const rest=partyOf(p.k);if(p.k===20&&!rest.length||p.k===21&&!rest.length)p.st.del();else if(p.k===20&&p.it===UID&&rest.length)p.st.all({t:'tag',c:Date.now(),pl:[rest[Math.random()*rest.length|0].id]});p.ring?.removeFromParent();for(const b of p.boxes)b.m?.removeFromParent();$('.phud',ui)?.remove();if(mode==='world'){upd({pad:0});closeAll();for(const e of ents.values()){e.spd=0;if(e.bot)e.nx=time+1}}}
function onParty(d,first){const p=party;if(p.k===20){const it=d&&d.pl&&d.pl[0];if(it&&it!==p.it||d&&d.c!==p.c&&it){p.c=d.c;const was=p.it;p.it=it;p.frz=time+(first?0:1.9);p.chk=time;if(it===UID){p.best=Math.max(p.best,time-p.free);SND.lose();emote('spin');speak('תפסו אותך! עכשיו תורך לתפוס')}else if(was===UID){p.free=time;SND.pt();emote('dance')}else SND.pop();if(was&&!first){const e=ents.get(it);e?.mini.emote('spin')}}}
  else{if(!d||!d.c){if(!partyOf(21).length||first&&!d)huntNew();return}if(d.c!==p.c){p.c=d.c;for(const b of p.boxes)b.m?.removeFromParent();p.boxes=spotsFor(d.c).map(([x,z])=>({x,z,by:null}));p.over=0;p.nm={};if($('.hend'))closeAll()}
    const pl=d.pl||{};p.nm=d.nm||p.nm||{};p.boxes.forEach((b,i)=>{const w=pl[i];if(w&&!b.by){b.by=w;const e=ents.get(w);if(e&&!hidden.has(w))b.nm=e.r.n;if(!first)dig(b,w)}else if(w)b.by=w});
    if(p.boxes.length&&p.boxes.every(b=>b.by)&&!p.over){p.over=1;setTimeout(()=>{if(party===p&&p.over)huntEnd()},1500)}}}
// --- מטמון ---
const spotsFor=c=>{const q=rng(c%1e9),o=[];let g=0;while(o.length<6&&g++<900){const a=q()*6.283,r=4+q()*14.5,v={x:Math.sin(a)*r,z:Math.cos(a)*r},x=v.x,z=v.z;if(z<-9&&Math.abs(x)<4||PADS.some(p=>Math.hypot(x-p.x,z-p.z)<p.r+.6)||TRAMPS.some(p=>Math.hypot(x-p.x,z-p.z)<p.r+.8)||o.some(k=>Math.hypot(x-k[0],z-k[1])<5))continue;world.fix(v);if(Math.hypot(v.x-x,v.z-z)>.01)continue;o.push([x,z])}return o};
function huntNew(){const p=party;if(!p||p.k!==21)return;p.st.all({t:'hunt',c:Date.now(),pl:null})}
function dig(b,w){const m=b.m||(b.m=chest());m.position.set(b.x,0,b.z);scene.add(m);b.pop=time;if(w===UID){SND.win();confetti();emote('dance');speak('מצאת אוצר!')}else{SND.pop();const e=ents.get(w);if(e){e.mini.emote('dance');toast(`<p class="sm">💎 האוצר הזה של ${esc(e.r.n)}!</p>`,2200)}}setTimeout(()=>m.removeFromParent(),2600)}
function huntEnd(){const p=party,c={};for(const b of p.boxes)c[b.by]=(c[b.by]||0)+1;const nm=w=>w===UID?'אני':ents.get(w)?.r.n||p.boxes.find(b=>b.by===w&&b.nm)?.nm||'מישהו שיצא';const l=Object.entries(c).sort((a,b)=>b[1]-a[1]),top=l[0][1],win=(c[UID]||0)===top;if(win){SND.win();confetti()}
  sheet(`<h2 class="ct">${win?(l.filter(x=>x[1]===top).length>1?'תיקו בראש! 🎉':'הכי הרבה אוצרות אצלך! 🎉'):`הכי הרבה אוצרות: ${esc(nm(l[0][0]))}!`}</h2><div class="rk">${l.map(([w,n])=>`<div class="${w===UID?'me':''}"><b>${esc(nm(w))}</b><span>${'💎'.repeat(n)}</span></div>`).join('')}</div><div class="endr"><button class="btn mint" data-a="pnew">עוד סיבוב!</button><button class="btn pale" data-a="pout">לצאת</button></div>`,'hend')}
function partyTick(dt){const p=party,hum=partyOf(p.k),al=[me,...hum],solo=!hum.length,bt=[...ents.values()].filter(e=>e.bot&&!hidden.has(e.id)),T=$('.pt',ui);if(time-p.t0<1||!p.ready)return;
  if(p.k===20){const all=solo?[me,...bt]:al;let it=all.find(e=>e.id===p.it);
    // אין תופס: הראשון לפי הסדר בוחר
    if(!it){if(time-p.chk>1.2&&al.slice().sort((a,b)=>a.id<b.id?-1:1)[0]===me){p.chk=time;p.st.all({t:'tag',c:Date.now(),pl:[all[Math.random()*all.length|0].id]})}if(T)T.textContent='מי יהיה התופס?';return}
    const fr=time<p.frz;for(const e of all)e.spd=e===it?(fr?.01:e.bot?(DIM==='hadar'?3.3:4.2):5.5):e.bot?(DIM==='hadar'?2.9:3.7):0;
    if(!p.ring){p.ring=itRing();scene.add(p.ring)}p.ring.position.set(it.pos.x,it.pos.y,it.pos.z);p.ring.scale.setScalar(1+Math.sin(time*6)*.07);p.ring.getObjectByName('a').position.y=it.mini.H+1.05+Math.sin(time*5)*.1;p.ring.rotation.y=time*2;
    if(!fr&&(it===me||it.bot&&solo)){for(const e of all)if(e!==it&&Math.hypot(e.pos.x-it.pos.x,e.pos.z-it.pos.z)<1.35){p.chk=time;p.frz=time+2;p.st.all({t:'tag',c:Date.now(),pl:[e.id]});break}}
    if(solo)for(const e of bt){if(e===it){const t=all.filter(x=>x!==e).sort((a,b)=>Math.hypot(a.pos.x-e.pos.x,a.pos.z-e.pos.z)-Math.hypot(b.pos.x-e.pos.x,b.pos.z-e.pos.z))[0];if(!fr)e.tg.set(t.pos.x,0,t.pos.z)}else if(time>(e.pn||0)){e.pn=time+.45+Math.random()*.5;const dx=e.pos.x-it.pos.x,dz=e.pos.z-it.pos.z,d=Math.hypot(dx,dz)||1;let a=Math.atan2(dx,dz)+(Math.random()-.5)*1.5;if(d>9){if(Math.random()<.6)continue;a=Math.random()*6.283}const v={x:e.pos.x+Math.sin(a)*4,z:e.pos.z+Math.cos(a)*4};if(Math.hypot(v.x,v.z)>18){const c=Math.atan2(-e.pos.x,-e.pos.z)+(Math.random()<.5?1:-1);v.x=e.pos.x+Math.sin(c)*4;v.z=e.pos.z+Math.cos(c)*4}if(v.z<-9)v.z=-8;world.fix(v);e.tg.set(v.x,0,v.z)}}
    if(T)T.innerHTML=it===me?(fr?'<b>תפסו אותך!</b><br>עוד רגע רצים…':'<b class="rd">תורך לתפוס!</b><br>רצים אחרי כולם'):`<b>בורחים מ${esc(it.r.n)}!</b><br>⏱️ ${Math.floor(time-p.free)} שניות בחופש${p.best>1?` · שיא ${Math.floor(Math.max(p.best,time-p.free))}`:''}`}
  else{const left=p.boxes.filter(b=>!b.by);for(const b of p.boxes)if(b.pop){const a=time-b.pop;b.m.position.y=Math.sin(Math.min(a*2,1)*Math.PI/2)*.5;b.m.rotation.y=a*3}
    if(!left.length){if(T)T._h=T.textContent=p.boxes.length?'כל האוצרות נמצאו! 💎':'מחביאים אוצרות…';return}let n=null,nd=1e9;for(const b of left){const d=Math.hypot(b.x-me.pos.x,b.z-me.pos.z);if(d<nd){nd=d;n=b}}
    if(nd<1.1&&!n.ask){n.ask=1;setTimeout(()=>{n.ask=0},1500);p.st.set('pl/'+p.boxes.indexOf(n),UID)}
    const lv=nd<2.6?4:nd<5?3:nd<8.5?2:nd<12?1:0;if(time>p.beep){p.beep=time+[2.4,1.7,1.1,.6,.3][lv];beep([[260],[330],[440],[620],[880]][lv],'sine',.05,.07)}
    if(T){const w=['קר כקרח ❄️','קריר 🌬️','פושר 🌤️','חם! ☀️','רותח!!! 🔥'][lv];const h=`<b class="l${lv}">${w}</b><div class="bar"><i style="width:${[8,28,52,76,100][lv]}%" class="l${lv}"></i></div><small>💎 ${p.boxes.length-left.length} מתוך ${p.boxes.length} נמצאו</small>`;if(T._h!==h)T.innerHTML=T._h=h}
    if(solo)for(const e of bt){if(time<(e.pn||0))continue;e.pn=time+5+Math.random()*4;if(e.hb&&!e.hb.by&&Math.hypot(e.pos.x-e.hb.x,e.pos.z-e.hb.z)<1.3){p.st.set('pl/'+p.boxes.indexOf(e.hb),e.id);e.hb=null;continue}if(Math.random()<.24&&time-p.t0>12){e.hb=left[Math.random()*left.length|0];e.tg.set(e.hb.x,0,e.hb.z)}else{e.hb=null;const v={x:(Math.random()-.5)*26,z:(Math.random()-.4)*20};world.fix(v);e.tg.set(v.x,0,v.z)}}}}

// ================= טורניר שחמט (נוקאאוט, עד 8) =================
let tour=null,tst=null,tnext=0,tgone=0,tdone='';const pre=id=>String(id).slice(0,9),bot$=id=>String(id)[0]==='z',entP=id=>bot$(id)?ents.get(id):[...ents.values()].find(e=>!e.bot&&pre(e.id)===pre(id));
const TP='games/chT';function tourWatch(){tour=null;tdone='';if(DIM!=='h3')return;if(net){const b=net;tst={set:(p,v)=>b.set(TP+'/'+p,v).catch(()=>{}),all:v=>b.set(TP,v).catch(()=>{})};offs.push(b.val(TP,onTour))}else{const l=localStore();let cur=null;tst={set:(p,v)=>l.set(p,v),all(v){l.set('root',null);l.set('pl',{});l.set('nm',{});l.set('mv',{});for(const k in v)l.set(k,v[k])}};offs.push(l.on(d=>onTour(d.c?d:null)))}}
// סדר השחקנים נקבע לפי תאריך ההתחלה, ולכן זהה אצל כולם
const order=d=>{const h=s=>{let x=(d.c%1e9)|0;for(const c of s)x=Math.imul(x^c.charCodeAt(0),16777619)>>>0;return x};return Object.keys(d.pl||{}).filter(k=>d.pl[k]).sort((a,b)=>h(a)-h(b)||(a<b?-1:1))};
function bracket(d){const p=order(d),n=p.length;let S=2;while(S<n)S*=2;const W=(d.mv&&d.mv.w)||{},M=[];let pr=[];for(let m=0;m<S/2;m++){const a=m,b=S-1-m<n?S-1-m:null;M.push({i:m,r:0,a,b,w:b===null?a:W[m]??null})}pr=M.slice();let r=1;while(pr.length>1){const nx=[];for(let j=0;j<pr.length;j+=2){const x={i:M.length,r,a:pr[j].w,b:pr[j+1].w,w:null};x.w=x.a!=null&&x.b!=null?W[x.i]??null:null;M.push(x);nx.push(x)}pr=nx;r++}return{p,M,rounds:r,champ:pr[0].w}}
const nmT=(d,id)=>d.nm?.[id]||entP(id)?.r.n||'?',mySlot=()=>tour?order(tour).findIndex(id=>pre(id)===pre(UID)):-1,tourOver=()=>!!tour&&tour.st==='play'&&bracket(tour).champ!=null;
function onTour(d){const was=tour;tour=d&&d.c&&d.c>Date.now()-4*36e5?d:null;if($('.tour',ui))tourUI();if(tour&&tour.st==='play'&&was&&was.st==='wait'&&was.c===tour.c&&mySlot()>=0&&!play)tourUI();if(tourOver()){const b=bracket(tour),id=b.p[b.champ],k=tour.c+'';if(tdone!==k){if(was&&was.c===tour.c&&was.st==='play'){const mine=pre(id)===pre(UID);if(mine){SND.win();confetti()}setTimeout(()=>{if(!play)tourUI();toast(`<b>🏆 הגביע של טורניר השחמט: ${mine?'שלך!':esc(nmT(tour,id))}</b>`,6000);if(mine){confetti();emote('dance')}},mine?2600:900)}tdone=k}}}
const tourNew=()=>{SND.pop();tst.all({t:'tour',st:'wait',c:Date.now(),pl:{[UID]:UID},nm:{[UID]:ST.name}});upd({s:{i:92,k:Math.random().toString(36).slice(2,7)}})};
function tourJoin(){if(!tour||tour.st!=='wait'||order(tour).length>=8)return;SND.pop();tst.set('pl/'+UID,UID);tst.set('nm/'+UID,ST.name)}
function tourLeave(){const k=order(tour).find(id=>pre(id)===pre(UID));if(k&&tour.st==='wait'){SND.tap();tst.set('pl/'+k,null);tst.set('nm/'+k,null)}}
function tourBot(){const f=[...ents.values()].find(e=>e.bot&&!tour.pl[e.id]);if(f&&order(tour).length<8){SND.pop();tst.set('pl/'+f.id,f.id);tst.set('nm/'+f.id,f.r.n)}}
function tourGo(){if(order(tour).length<2)return;SND.go();tst.set('st','play')}
function tourUI(){if(play||party)return;if(tour&&tourOver()&&$('.tour',ui)?.dataset.n){return}const q=sheet('','tour talk'),d=tour,X=`<button class="x" data-a="close" aria-label="סגירה">✕</button>`;if(!d){q.innerHTML=`<div class="hd"><div><h2>♟️ טורניר שחמט</h2></div>${X}</div><p class="sm">נרשמים, משחקים אחד נגד השני, ומי שמנצח עולה שלב עד הגביע. עד 8 משתתפים, ואפשר להוסיף רובוטים.</p><button class="btn hot" data-a="tnew">לפתוח טורניר!</button>`;return}
  const me$=mySlot()>=0;if(d.st==='wait'){const p=order(d);q.innerHTML=`<div class="hd"><div><h2>♟️ טורניר שחמט</h2><p class="sm">${p.length} מתוך 8 נרשמו</p></div>${X}</div><div class="opts"><div class="rk">${p.map(id=>`<div class="${pre(id)===pre(UID)?'me':''}"><b>${esc(nmT(d,id))}</b></div>`).join('')}</div></div><div class="endr">${me$?`<button class="btn hot" data-a="tgo" ${p.length<2?'disabled':''}>מתחילים!</button><button class="btn pale" data-a="tbot">🤖 רובוט</button><button class="btn pale" data-a="tout">לצאת</button>`:`<button class="btn mint" data-a="tjoin" ${p.length>7?'disabled':''}>אני בפנים!</button>`}</div>`;return}
  const b=bracket(d),RN=i=>['גמר','חצי גמר','רבע גמר'][b.rounds-1-i]||'',N=s=>s==null?'…':esc(nmT(d,b.p[s]));let h='';for(let r=0;r<b.rounds;r++)h+=`<p class="sm"><b>${RN(r)}</b></p>${b.M.filter(m=>m.r===r).map(m=>`<div class="mt"><span class="${m.w===m.a&&m.w!=null?'win':''}">${N(m.a)}</span><i>${m.b===null&&m.r===0?'':'⚔️'}</i><span class="${m.w===m.b&&m.w!=null?'win':''}">${m.b===null&&m.r===0?'עולה ישר':N(m.b)}</span></div>`).join('')}`;
  q.innerHTML=`<div class="hd"><div><h2>${b.champ!=null?'🏆 '+N(b.champ):'♟️ טורניר שחמט'}</h2></div>${X}</div><div class="opts">${h}</div>${b.champ!=null?'<button class="btn hot" data-a="tnew">טורניר חדש!</button>':`<p class="sm ct">${me$?'כשיגיע תורך, המשחק ייפתח לבד.':'אפשר לעודד את השחקנים!'}</p>`}`}
// תוצאה של משחק טורניר. שני הצדדים כותבים אותו דבר
function tourResult(ids,w,c){if(!tour||tour.st!=='play'||w==null)return;const b=bracket(tour),m=b.M.find(m=>m.w==null&&m.a!=null&&m.b!=null&&ids.every(id=>[b.p[m.a],b.p[m.b]].some(x=>pre(x)===pre(id))));if(!m)return;const win=ids[w===-1?tieBreak(c):w];tst.set('mv/w/'+m.i,[m.a,m.b].find(s=>pre(b.p[s])===pre(win)))}
const inTour=ids=>{if(!tour||tour.st!=='play')return false;const b=bracket(tour);return b.M.some(m=>m.b!=null&&m.a!=null&&ids.every(id=>[b.p[m.a],b.p[m.b]].some(x=>pre(x)===pre(id))))};
setInterval(()=>{if(mode!=='world'||!tour||tour.st!=='play'||document.hidden)return;const b=bracket(tour);if(b.champ!=null)return;const boss=b.p.find(id=>!bot$(id)&&entP(id)),my=mySlot();
  for(const m of b.M)if(m.w==null&&m.a!=null&&m.b!=null&&bot$(b.p[m.a])&&bot$(b.p[m.b])&&boss&&pre(boss)===pre(UID)&&Math.random()<.2)tst.set('mv/w/'+m.i,Math.random()<.5?m.a:m.b);
  const m=b.M.find(m=>m.w==null&&m.a!=null&&m.b!=null&&(m.a===my||m.b===my));if(!m||my<0||play||party){tnext=0;return}const os=m.a===my?m.b:m.a,oid=b.p[os],o=entP(oid);
  if(!o){tgone=tgone||time;if(time-tgone>40){tgone=0;tst.set('mv/w/'+m.i,my);toast(`<p class="sm">${esc(nmT(tour,oid))} לא כאן, אז עולים שלב!</p>`)}return}tgone=0;
  if(o.r.b||o.busy||o.r.pad>=20&&o.r.pad<30)return;if(!tnext){tnext=time+6;SND.msg();speak('הגיע תורך בטורניר');toast(`<b>♟️ הגיע תורך בטורניר! נגד ${esc(o.r.n)}</b>`,5500);return}
  if(time>tnext&&(o.bot||my<os)){tnext=time+12;closeAll();begin('chess',my<os?[me,o]:[me,o],!o.bot)}},1000);

// ================= הודעה קולית אישית: מילד אחד לילד אחד =================
// נשמרת אצל המקבל בלבד (voice/<המקבל>), ונמחקת מהשרת ברגע שהגיעה
let canVoice=false,rec=null,recT=null,vplay=null,lastV=0;
function voiceIn(v){if(!v||!v.a)return;net?.remove('voice/'+UID);const c=v.a.indexOf('|'),id=v.a.slice(0,c),a=v.a.slice(c+1);if(c<5||hidden.has(id))return;const e=ents.get(id);if(!e||e.bot)return;addLog(id,0,-2,'',a);SND.msg();if(talk===id){talkUI(id);if(!rec&&ST.snd)playV(a)}
  else{const t=toast(`<img src="${face(e.r.l)}" alt=""><div><b>${esc(e.r.n)}</b><br>🎙️ הודעה קולית</div><button class="btn mint" data-vl>▶ לשמוע</button>`,15000);$('[data-vl]',t).onclick=()=>{t.remove();wake();if(!play&&!party){openTalk(id);seg='say';talkUI(id)}playV(a)}}}
function playV(a){wake();try{vplay?.stop?.();vplay=V.play(AC,a);return vplay}catch(e){}}
function micInfo(){SND.tap();const id=talk,n=ents.get(id)?.r.n||'';const q=sheet(`<h2>🎙️ הודעה קולית</h2><p class="sm">מחזיקים את הכפתור, מדברים עד 6 שניות ועוזבים. <b>ההודעה מגיעה רק אל ${esc(n)}</b>, והיא לא נשמרת.</p><p class="sm">לא אומרים שם משפחה, כתובת או מספר טלפון. אם מישהו אומר משהו לא נעים, לוחצים 🙈 ומספרים למבוגר.</p><div class="endr"><button class="btn mint" data-ok>ההורים מרשים</button><button class="btn pale" data-no>לא עכשיו</button></div>`);speak('לפני שמדברים, שואלים את ההורים');const back=()=>{if(ents.has(id)){talk=id;seg='say';talkUI(id)}else closeAll()};$('[data-no]',q).onclick=back;
  $('[data-ok]',q).onclick=async()=>{wake();try{const r=await V.record(AC);r.stop();mem.set('vok',1);back();toast('<p class="sm">מוכן! מחזיקים את הכפתור ומדברים.</p>')}catch(e){back();toast('<p class="sm">אין גישה למיקרופון. אפשר לאשר אותו בהגדרות הדפדפן.</p>',6000)}}}
async function micDown(b){if(rec||play||!talk)return;if(!mem.get('vok',0))return micInfo();if(performance.now()-lastV<1200)return;wake();vplay?.stop?.();const c=rec={to:talk};b.classList.add('on');$('span',b).textContent='רגע…';try{const r=await V.record(AC);if(rec!==c||c.up){r.stop();if(rec===c)rec=null;micOff();return}c.r=r;recT=setTimeout(micUp,6000);$('span',b).textContent='מקשיבים… עוזבים כדי לשלוח'}catch(e){rec=null;micOff();toast('<p class="sm">אין גישה למיקרופון. אפשר לאשר אותו בהגדרות הדפדפן.</p>',6000)}}
const micOff=()=>{const b=$('.mic',ui);if(b){b.classList.remove('on');$('span',b).textContent=b.dataset.l}};
function micUp(){clearTimeout(recT);const c=rec;if(!c)return;if(!c.r){c.up=1;return}rec=null;micOff();const a=c.r.stop();lastV=performance.now();if(!a){toast('<p class="sm">לא שמענו. מחזיקים את הכפתור ומדברים קצת יותר קרוב.</p>');return}if(!net||!ents.has(c.to)){toast('<p class="sm">ההודעה לא נשלחה, כי הצד השני כבר לא בממד.</p>');return}
  net.set('voice/'+c.to,{k:Math.random().toString(36).slice(2,7),a:UID+'|'+a}).then(()=>{SND.pop();addLog(c.to,1,-2,'',a);if(talk===c.to)talkUI(c.to)}).catch(()=>toast('<p class="sm">ההודעה לא נשלחה. ננסה שוב?</p>'))}
addEventListener('pointerdown',e=>{const b=e.target.closest?.('.mic');if(b){e.preventDefault();micDown(b)}});for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>{if(rec)micUp()});document.addEventListener('contextmenu',e=>{if(e.target.closest?.('.mic'))e.preventDefault()});

// ================= עורך החדר =================
// ed = מצב עריכה: גרירה באצבע, סיבוב, צבע, שכפול ומחיקה
let ed=null;const ithumb={};let edCat=0;
function itemImg(t){if(ithumb[t])return ithumb[t];const d=IT[t],m=buildItem(t,d.c,DIM),g=new T.Group();m.geometry.computeBoundingBox();const b=m.geometry.boundingBox,c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3());m.position.set(-c.x,-c.y,-c.z);g.add(m);if(d.f)g.rotation.x=.75;else g.rotation.x=.16;const u=shoot(g,0,Math.max(s.x,s.y,s.z*.9)*2.35+.5,d.w?.2:d.f?0:.55).toDataURL();m.geometry.dispose();return ithumb[t]=u}
function roomUI(){closeAll();path=[];ed={sel:null,drag:null,box:null};me.faceTo=null;me.vis(false);ui.innerHTML=topbar('<span class="cnt" hidden></span>')+'<div class="sheet redit"></div>';hereUI();edUI()}
function edSave(){home.save();ST.room=home.cfg;save()}
function edSel(o){if(ed.box){ed.box.removeFromParent();ed.box.geometry.dispose();ed.box=null}ed.sel=o;if(o){ed.box=new T.BoxHelper(o.m,'#ffc933');ed.box.material.depthTest=false;ed.box.material.linewidth=3;home.scene.add(ed.box)}edUI()}
function edUI(){const q=$('.redit',ui);if(!q)return;tj++;const o=ed.sel;if(o){const d=IT[o.it[0]];q.innerHTML=`<div class="hd"><img src="${itemImg(o.it[0])}" alt=""><div><h2>${d.n}</h2><p class="sm">גוררים באצבע כדי להזיז</p></div><button class="x" data-e="ok" aria-label="סיום">✓</button></div><div class="tools">${d.w?'':'<button class="btn pale" data-e="rot">↻ לסובב</button>'}<button class="btn pale" data-e="dup">⧉ עוד אחד</button><button class="btn hot" data-e="del">🗑 למחוק</button></div>${colRow('ic',o.it[1])}`;q.querySelector('.sw.on')?.scrollIntoView({inline:'center',block:'nearest'})}
  else{const c=home.cfg,row=(t,k,a)=>`<p class="sm">${t}</p><div class="tabs">${a.map((n,i)=>`<button data-e="set" data-sk="${k}" data-v2="${i}" class="${c[k]===i?'on':''}">${Array.isArray(n)?n.join(' '):n}</button>`).join('')}</div>`;
    q.innerHTML=`<div class="hd"><div><h2>🛋️ החדר שלי</h2><p class="sm">${home.items.length} מתוך ${MAXIT} חפצים. לוחצים על חפץ בחדר כדי לשנות אותו</p></div><button class="btn mint" data-e="done">סיימתי</button></div><div class="tabs">${[...CATN,['🎨','קירות ורצפה']].map(([e,n],i)=>`<button data-e="cat" data-v2="${i}" class="${i===edCat?'on':''}">${e} ${n}</button>`).join('')}</div><div class="opts">${edCat===CATN.length?row('גודל החדר','s',['רגיל','גדול','ענק'])+`<p class="sm">צבע הקירות</p>${colRow('wc',c.w,WALLC)}`+row('דוגמה על הקיר','wp',WPAT)+`<p class="sm">צבע הרצפה</p>${colRow('fc',c.f,FLOORC)}`+row('סוג הרצפה','fp',FPAT)+row('השמיים בחוץ','sky',SKYN):`<div class="its">${IT.map((d,i)=>d.g===edCat?`<button data-e="add" data-v2="${i}"><img data-it="${i}" alt=""><span>${d.n}</span></button>`:'').join('')}</div>`}</div>`;
    const job=++tj,l=$$('[data-it]',q);(function nx(){if(job!==tj)return;const t0=performance.now();while(l.length&&performance.now()-t0<14){const m=l.shift();m.src=itemImg(+m.dataset.it)}if(l.length)requestAnimationFrame(nx)})()}}
function edClick(b){const k=b.dataset.e,v=+b.dataset.v2,o=ed.sel,keep=()=>{const s=$('.redit .opts',ui),y=s?.scrollTop||0;edUI();const n=$('.redit .opts',ui);if(n)n.scrollTop=y};SND.tap();
  if(k==='done'){edSel(null);edSave();ed=null;me.vis(true);me.tg.set(.3,0,.6);home.fix(me.tg);me.pos.set(me.tg.x,0,me.tg.z);me.mini.emote('dance');SND.win();homeUI()}
  else if(k==='ok')edSel(null);else if(k==='cat'){edCat=v;edUI();$('.redit .tabs .on',ui)?.scrollIntoView({inline:'center',block:'nearest'})}
  else if(k==='add'||k==='dup'){if(home.items.length>=MAXIT){toast(`<p class="sm">החדר מלא! אפשר למחוק חפץ או להגדיל את החדר.</p>`);return}const t=k==='add'?v:o.it[0],[x,z,r]=home.free(t),n=home.add([t,k==='add'?IT[t].c:o.it[1],x,z,k==='add'||IT[t].w?r:o.it[4]]);n.wob=time;SND.pop();edSave();edSel(n)}
  else if(k==='rot'){o.it[4]=(o.it[4]+1)%8;home.all();o.wob=time;edSave()}
  else if(k==='del'){const it=o.it.slice();edSel(null);home.del(o);edSave();edUI();SND.pop();const t=toast(`<p class="sm">${IT[it[0]].n}: הוצאנו מהחדר.</p><button class="btn pale" data-un>להחזיר</button>`,6000);$('[data-un]',t).onclick=()=>{t.remove();if(ed){const n=home.add(it);n.wob=time;edSave();edUI()}}}
  else if(k==='set'){home.cfg[b.dataset.sk]=v;home.shell();home.all();edSave();keep()}}
function edColor(f,i){if(f==='ic'&&ed.sel){home.paint(ed.sel,i);ed.sel.wob=time}else if(f==='wc'){home.cfg.w=i;home.shell()}else if(f==='fc'){home.cfg.f=i;home.shell()}edSave();const s=$('.redit .opts',ui),y=s?.scrollTop||0,xs=$$('.redit .strip',ui).map(q=>q.scrollLeft);if(ed.sel){$$('.redit .sw',ui).forEach(b=>b.classList.toggle('on',+b.dataset.i===i))}else{edUI();const n=$('.redit .opts',ui);if(n)n.scrollTop=y;$$('.redit .strip',ui).forEach((q,k)=>q.scrollLeft=xs[k]||0)}}
// מה נמצא מתחת לאצבע
function itemAt(R,x,y){v2.set(x/W*2-1,1-y/Hh*2);ray.setFromCamera(v2,cam);const h=ray.intersectObjects(R.items.map(o=>o.m),false)[0];if(h)return h.object.userData.o;let b=null,bd=30;for(const o of R.items){worldPos.copy(o.m.position).project(cam);const d=Math.hypot((worldPos.x+1)/2*W-x,(1-worldPos.y)/2*Hh-y);if(d<bd){bd=d;b=o}}return b}
function edDown(e){const o=itemAt(home,e.clientX,e.clientY);if(o){if(ed.sel!==o)edSel(o);SND.tap();const p=pick(e.clientX,e.clientY);ed.drag={o,dx:p&&!IT[o.it[0]].w?o.it[2]-p.x:0,dz:p&&!IT[o.it[0]].w?o.it[3]-p.z:0,x:e.clientX,y:e.clientY,on:0}}else if(ed.sel)edSel(null)}
const wp1=new T.Plane(new T.Vector3(0,0,1),0),wp2=new T.Plane(new T.Vector3(1,0,0),0);
function edMove(e){const g=ed.drag;if(!g)return;if(!g.on&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<7)return;g.on=1;const it=g.o.it;if(IT[it[0]].w){v2.set(e.clientX/W*2-1,1-e.clientY/Hh*2);ray.setFromCamera(v2,cam);wp1.constant=home.D/2-.19;wp2.constant=home.W/2-.19;const a=ray.ray.intersectPlane(wp1,new T.Vector3()),b=ray.ray.intersectPlane(wp2,new T.Vector3());const A=a&&a.x>-home.W/2+.1,B=b&&b.z>-home.D/2+.1;if(A&&!(B&&it[4]&&a.x<-home.W/2+.35)){it[2]=a.x;it[3]=a.y;it[4]=0}else if(B){it[2]=-b.z;it[3]=b.y;it[4]=1}}
  else{const p=pick(e.clientX,e.clientY);if(!p)return;it[2]=p.x+g.dx;it[3]=p.z+g.dz}home.all()}
function edUp(){if(ed?.drag){if(ed.drag.on){SND.pop();edSave()}ed.drag=null}}
// נגיעה בחפץ כשלא עורכים: הוא מגיב
const TUNE={piano:()=>{const n=[523,587,659,698,784,880,988];beep([pickN(n),pickN(n),pickN(n),pickN(n)],'triangle',.12,.3)},drum:()=>beep([110,82,160],'square',.07,.09),gtr:()=>beep([196,247,294,392],'sawtooth',.05,.35),horn:()=>beep([440,554],'square',.05,.25),roar:()=>beep([130,98,82],'sawtooth',.08,.3),boing:()=>SND.boing(),ball:()=>beep([220,190],'sine',.12,.09),arc:()=>beep([660,880,1100,1320],'square',.04,.08),up:()=>beep([523,784],'triangle',.09),tick:()=>beep([1200,900],'square',.03,.04),bub:()=>beep([500,720,620,900],'sine',.05,.07)},pickN=a=>a[Math.random()*a.length|0];
function touchItem(R,x,y){const o=itemAt(R,x,y);if(!o||IT[o.it[0]].f)return;o.wob=time;(TUNE[IT[o.it[0]].q]||SND.pop)()}

// ================= אירוח: מבקרים אחד אצל השני בבית =================
const GR=h=>'games/R'+h,chunk=s=>(s.match(/.{1,70}/g)||[]);
async function enterHouse(host,str,own){if(mode!=='world'||play||party||house)return;closeAll();$('.inv')?.remove();const f=fade.classList.contains('on');if(!f){fade.textContent='';fade.style.background=DIM==='h3'?'#d9ccff':'#ffe9b8';fade.classList.add('on');await wait(400);if(mode!=='world'||house)return fade.classList.remove('on')}
  const room=makeRoom(DIM,decRoom(str,DIM));house={host,own:!!own,room,pl:{[UID]:1},seen:0};scene=room.scene;const p=room.fix({x:room.W/2-.9,z:.95});me.pos.set(p.x,0,p.z);me.tg.set(p.x-1,0,p.z);room.fix(me.tg);if(me.pet)me.pet.g.position.set(p.x,0,p.z+.5);me.faceTo=null;C.snap=1;
  upd({pad:30,b:0,x:+me.pos.x.toFixed(2),z:+me.pos.z.toFixed(2),tx:+me.tg.x.toFixed(2),tz:+me.tg.z.toFixed(2)});
  if(net){const b=net,H=house;if(own){b.disc(GR(UID));b.set(GR(UID),{t:'room',c:Date.now(),fc:chunk(str),pl:{[UID]:UID}}).catch(()=>{})}else{b.disc(GR(host)+'/pl/'+UID);b.set(GR(host)+'/pl/'+UID,UID).catch(()=>{})}
    H.off=b.val(GR(host),d=>{if(house!==H)return;const pl=d&&d.pl||{};if(!pl[host]){if(H.seen&&!own){toast(`<p class="sm">הבית נסגר. חוזרים לממד!</p>`);leaveHouse()}return}for(const k in pl)if(!H.pl[k]&&k!==UID&&H.seen){const e=ents.get(k);if(e&&!hidden.has(k)){SND.msg();toast(`<img src="${face(e.r.l)}" alt=""><div><b>${esc(e.r.n)}</b> בבית עכשיו!</div>`,3000)}}H.pl={...pl,[UID]:1};H.seen=1;houseCnt()})}
  houseUI();SND.pop();if(!f){await wait(150);fade.classList.remove('on')}}
const hostNm=()=>house.own?'הבית שלי':'הבית של '+(ents.get(house.host)?.r.n||'חבר');
function houseCnt(){const c=$('.cnt',ui);if(c&&house)c.textContent='🏠 '+people().length}
function houseUI(){worldUI();$('.top h1',ui).textContent=hostNm();$('[data-a=home]',ui).remove();const g=$('[data-a=games]',ui);if(house.own)g.outerHTML='<button class="ic" data-a="hinv" aria-label="להזמין חברים">➕</button>';else g.remove();$('.dock',ui).insertAdjacentHTML('beforeend','<button class="ic" data-a="hout" aria-label="לצאת לממד">🚪</button>');houseCnt();if(house.own)toast('<p class="sm">🏠 הבית פתוח! לוחצים ➕ כדי להזמין חברים.</p>',4500)}
function leaveHouse(quiet){const H=house;if(!H)return;if(play)endPlay(true);if(!quiet)closeAll();H.off?.();if(net){if(H.own){net.undisc(GR(UID));net.remove(GR(UID))}else{net.undisc(GR(H.host)+'/pl/'+UID);net.remove(GR(H.host)+'/pl/'+UID)}}house=null;scene=world.scene;
  for(const e of ents.values()){if(e.guest){e.guest=0;e.pos.set((Math.random()-.5)*6,0,-5);e.tg.copy(e.pos);e.nx=time+2}world.scene.add(e.mini.g);if(e.pet)world.scene.add(e.pet.g);if(!e.me&&!e.bot&&e.r.pad!==30)e.pos.set(e.tg.x,0,e.tg.z)}
  H.room.dispose();me.pos.set(0,0,-15);me.tg.set((Math.random()-.5)*4,0,-6.2);if(me.pet)me.pet.g.position.set(-.8,1.5,-15);arrived=time;C.snap=1;C.ty=0;C.tl.set(0,1,-9);if(quiet)return;upd({pad:0,x:0,z:-15,tx:+me.tg.x.toFixed(2),tz:-6.2});worldUI();SND.pop()}
function tickHouse(dt){if(time>(house.ct||0)){house.ct=time+1;houseCnt()}for(const e of ents.values()){if(!e.guest||e.busy||talk===e.id)continue;if(e.follow&&time>e.follow)e.follow=0;if(e.follow){const dx=e.pos.x-me.pos.x,dz=e.pos.z-me.pos.z,d=Math.hypot(dx,dz)||1;if(d>1.7){e.tg.set(me.pos.x+dx/d*1.4,0,me.pos.z+dz/d*1.4);house.room.fix(e.tg)}continue}if(time<e.nx)continue;e.nx=time+4+Math.random()*5;e.faceTo=null;const q=Math.random();if(q<.2)e.mini.emote(pickN(['wave','jump','dance','spin']));else if(q<.38){const o=pickN(house.room.items)||null;botTalk(e,{t:o?pickN([`איזה יופי ה${IT[o.it[0]].n} שלך!`,`וואו, יש פה ${IT[o.it[0]].n}!`,'איזה כיף לבקר פה!']):'איזה בית גדול!'})}else{e.tg.set((Math.random()-.5)*house.room.W,0,(Math.random()-.5)*house.room.D);house.room.fix(e.tg)}}}
// הזמנה: פותחים את הבית ומחכים בפנים
async function askHome(o){if(play||party)return;if(!o.bot&&(o.r.b||o.r.pad>=20)){toast(`<p class="sm">${esc(o.r.n)} באמצע משהו. עוד רגע אפשר להזמין שוב.</p>`);return}const id=o.id;closeAll();if(!house)await enterHouse(UID,encRoom(ST.room),1);if(!house||!house.own)return;const e=ents.get(id);if(!e)return;
  if(e.bot){e.guest=1;e.goal=null;e.follow=0;const p=house.room.fix({x:house.room.W/2-.8,z:1.2});e.pos.set(p.x,0,p.z);e.tg.set(0,0,.8);house.room.fix(e.tg);e.nx=time+4;setTimeout(()=>{if(e.guest)botTalk(e,{t:pickN(['תודה שהזמנת אותי! איזה בית יפה!','וואו, זה החדר שלך? מהמם!']),r:[24,30,14]},UID)},1300);return}
  if(net)net.set(`inv/${id}/${UID}`,{g:'R'+UID,t:'visit',n:ST.name,a:0}).then(()=>toast(`<p class="sm">ההזמנה נשלחה אל ${esc(e.r.n)} 💌</p>`)).catch(()=>{})}
function inviteUI(){const l=[...ents.values()].filter(e=>!e.me&&!hidden.has(e.id)&&!e.guest&&e.r.pad!==30);const q=sheet(`<div class="hd"><div><h2>את מי להזמין הביתה?</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="opts">${l.length?l.map(e=>`<div class="bl"><img src="${face(e.r.l)}" alt=""><b>${esc(e.r.n)}</b><button class="btn mint" data-hi="${e.id}">להזמין</button></div>`).join(''):'<p class="sm">כולם כבר פה!</p>'}</div>`,'talk');$$('[data-hi]',q).forEach(b=>b.onclick=()=>{const e=ents.get(b.dataset.hi);if(e)askHome(e)})}
function visitAsk(from,v){net.remove(`inv/${UID}/${from}`);const e=ents.get(from),no=()=>upd({s:{i:23,to:from,k:Math.random().toString(36).slice(2,7)}});if(play||party||house&&!house.own)return no();SND.msg();speak(`${v.n} רוצה לארח אותך בבית`);$('.inv')?.remove();
  const t=toast(`${e?`<img src="${face(e.r.l)}" alt="">`:''}<div><b>${esc(e?e.r.n:v.n)}</b><br>🏠 רוצה לארח אותך בבית!</div><button class="btn mint" data-y>באים!</button><button class="btn pale" data-n>לא עכשיו</button>`,0,'inv'),tm=setTimeout(()=>t.remove(),25000);
  $('[data-n]',t).onclick=()=>{clearTimeout(tm);t.remove();no()};$('[data-y]',t).onclick=async()=>{clearTimeout(tm);t.remove();closeAll();const d=await net.once('games/'+v.g).catch(()=>null);if(!d||!d.fc){toast('<p class="sm">הבית כבר נסגר. אולי בפעם הבאה!</p>');return}if(house)leaveHouse();enterHouse(from,Object.keys(d.fc).sort((a,b)=>a-b).map(k=>d.fc[k]).join(''))}}

// ================= שיחה =================
const logs={};let canWrite=false,draft='',lastTxt=0;
const line=(i,t,a,n)=>a?`<button class="vp" data-vp="${n}">▶ הודעה קולית</button>`:t?esc(t):`${PH[i][0]} ${PH[i][1]}`,FREE=[20,21,30,31,26,14];
function addLog(id,mine,i,t,a,r){(logs[id]??=[]).push([mine,i,t||'',a||'',r||null]);logs[id]=logs[id].slice(-12)}
function said(e,s){if(hidden.has(e.id))return;let t='';if(s.t){if(s.t==='·')return;t=e.bot&&s.own?s.t:checkText(s.t).t;if(!t)return}else if(!PH[s.i])return;
  if(s.to&&s.to!==UID)e.bubble(-1,'💬 …');else e.bubble(s.i,t);if(s.to===UID){addLog(e.id,0,s.i,t,'',s.r);SND.msg();speak(t||PH[s.i][1]);if(talk===e.id)talkUI(e.id);else if(!play)toast(`<img src="${face(e.r.l)}" alt=""><div><b>${esc(e.r.n)}</b><br>${line(s.i,t)}</div><button class="btn mint" data-t="${e.id}">לענות</button>`,7000)}}
function sayIt(i,to,t){const s={i,k:Math.random().toString(36).slice(2,7)};if(to)s.to=to;if(t)s.t=t;upd({s});me.bubble(i,t);SND.pop();speak(t||PH[i][1]);if(to){addLog(to,1,i,t);const e=ents.get(to);if(e&&e.bot){const q=t?botCmd(t):i;if(q!=null&&askBot(e,q,q!==35)){closeAll();e.faceTo=null;setTimeout(()=>{if(ents.get(to)===e)botSay(e,26,UID)},700);return}const o=CH.reply(botIx(e),t?-1:i,t||'',ST.name,botNm(e));setTimeout(()=>{if(ents.get(to)===e)botTalk(e,o,UID)},900+Math.min(o.t.length*18,1100))}}}
function askAll(i,t){const q=t?botCmd(t):i;if(q==null)return;if(!CMD[q]&&![14,35,36,37,38].includes(q)){const e=people().filter(e=>e.bot&&!e.busy).sort((a,b)=>Math.hypot(a.pos.x-me.pos.x,a.pos.z-me.pos.z)-Math.hypot(b.pos.x-me.pos.x,b.pos.z-me.pos.z))[0];if(e&&Math.random()<.85){const o=CH.reply(botIx(e),q,'',ST.name,botNm(e));setTimeout(()=>botTalk(e,{t:o.t}),1100)}return}const bs=people().filter(e=>e.bot&&!e.busy);const n=q===37?2:q===38?3:1;let k=0;for(const e of bs)if(k<n&&askBot(e,q)){const d=500+k++*350;setTimeout(()=>botSay(e,26),d)}}
function sendText(){const f=$('#tx');if(!f)return;const now=performance.now(),c=checkText(f.value);if(c.why==='empty')return f.focus();if(now-lastTxt<1200)return;
  if(c.why){SND.lose();const m=c.why==='info'?'בלי מספרי טלפון, כתובות וקישורים. שומרים על עצמנו.':'אי אפשר לשלוח את זה. ננסה במילים נעימות?';$('.wr').classList.remove('bad');void f.offsetWidth;$('.wr').classList.add('bad');$('.wn').textContent=m;speak(m);return}
  lastTxt=now;draft='';f.value='';const to=talk;sayIt(-1,to,c.t);if(to){if(talk)talkUI(to)}else{f.blur();closeAll();askAll(-1,c.t)}}
let seg='play',cat=0;
function openTalk(id){const e=ents.get(id);if(!e||play||party)return;if(talk!==id)draft='';talk=id;seg=(logs[id]||[]).some(x=>!x[0])?'say':'play';const dx=me.pos.x-e.pos.x,dz=me.pos.z-e.pos.z,d=Math.hypot(dx,dz)||1;if(d>2||d<1.2){const side=me.pos.x>=e.pos.x?1:-1;go(e.pos.x+side*1.75,e.pos.z+.25)}if(e.bot){e.tg.copy(e.pos);e.nx=time+30}SND.tap();talkUI(id)}
const writer=e=>(canVoice&&net&&!e.bot?`<button class="btn hot mic" data-l="מחזיקים ומדברים אל ${esc(e.r.n)}">🎙️ <span>מחזיקים ומדברים אל ${esc(e.r.n)}</span></button>`:'')+(canWrite||practice?`<div class="field wr"><input id="tx" maxlength="60" autocomplete="off" enterkeyhint="send" placeholder="לכתוב משהו…" aria-label="לכתוב הודעה"><button class="btn mint" data-a="send">שליחה</button></div><p class="wn sm" role="status"></p>`:'');
const sayBtns=(a,c='')=>`<div class="say ${c}">${a.map(i=>`<button data-s="${i}"><i>${PH[i][0]}</i>${PH[i][1]}</button>`).join('')}</div>`;
function talkUI(id){if(rec)return void setTimeout(()=>{if(talk===id)talkUI(id)},400);const e=ents.get(id),foc=document.activeElement?.id==='tx';$('.sheet',ui)?.remove();$('.dock')?.style.setProperty('display','none');const L=id?(logs[id]||[]):[],li=L.at(-1);const s=document.createElement('div');s.className='sheet talk';
  const cats=CATS[DIM];const body=id&&seg==='play'?`<div class="gl">${ORDER[DIM].map(g=>`<button data-g="${g}"><b>${GAMES[g].icon}</b>${GAMES[g].name}</button>`).join('')}</div>`:`${L.length?`<div class="log">${L.slice(-3).map(([m,i,t,a],q)=>`<p class="${m?'m':''}">${line(i,t,a,Math.max(0,L.length-3)+q)}</p>`).join('')}</div>`:''}${id?writer(e):''}${li&&!li[0]?sayBtns(li[4]?li[4]:li[2]||li[3]?FREE:PH[li[1]][2],'rep'):''}<div class="tabs">${cats.map((c,i)=>`<button data-c="${i}" class="${i===cat?'on':''}">${c[0]}</button>`).join('')}</div>${sayBtns(cats[cat][1])}`;
  s.innerHTML=(id?`<div class="hd"><img src="${face(e.r.l)}" alt=""><div><h2>${esc(e.r.n)}</h2>${e.r.pt?`<p class="sm">${PET_EMOJI[e.r.pt]} ${esc(e.r.pn||PETS[e.r.pt])}</p>`:''}</div>${e.bot?'':`<button class="x" data-a="hide" aria-label="להסתיר את הממדון הזה">🙈</button>`}<button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="seg"><button data-seg="play" class="${seg==='play'?'on':''}">🎮 לשחק</button><button data-seg="say" class="${seg==='say'?'on':''}">💬 לדבר</button></div>${same(e)&&house?'':`<button class="btn mint hm" data-a="hask">🏠 להזמין אליי הביתה</button>`}`:`<div class="hd"><div><h2>להגיד לכולם</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div>`)+`<div class="opts">${body}${!id&&BLK.length?`<button class="btn pale" data-a="blocked">🙈 חסומים (${BLK.length})</button>`:''}</div>`;ui.append(s);const f=$('#tx',s);if(f){f.value=draft;f.oninput=()=>{draft=f.value;$('.wn',s).textContent=''};f.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();sendText()}};if(foc)f.focus()}}
function sheet(h,cls=''){$('.sheet',ui)?.remove();$('.dock')?.style.setProperty('display','none');const s=document.createElement('div');s.className='sheet '+cls;s.innerHTML=h;ui.append(s);return s}
// רשימת החסומים: אפשר להחזיר כל אחד
function blockedUI(){SND.tap();const back=mode;const q=sheet(`<div class="hd"><div><h2>🙈 חסומים</h2></div><button class="x" data-x aria-label="סגירה">✕</button></div><div class="opts">${BLK.length?BLK.map(b=>`<div class="bl"><b>${esc(b.n)}</b><button class="btn mint" data-d="${b.d}">להחזיר</button></div>`).join(''):'<p class="sm">אין אף אחד חסום.</p>'}</div>`);const out=()=>{if(back==='home')homeUI();else closeAll()};$('[data-x]',q).onclick=out;$$('[data-d]',q).forEach(b=>b.onclick=()=>{unblock(b.dataset.d);SND.pop();count();blockedUI()})}
function closeAll(){talk=null;tj++;$('.sheet',ui)?.remove();$('.dock')?.style.removeProperty('display');if(mode==='world'&&me)me.faceTo=null}
let tt;function toast(h,ms=4000,cls=''){$('.toast:not(.inv)',ui)?.remove();const t=document.createElement('div');t.className='toast '+cls;t.innerHTML=h;ui.append(t);if(ms){clearTimeout(tt);tt=setTimeout(()=>t.remove(),ms)}return t}

// ================= משחקים =================
function localStore(){const d={},l=new Set();return{set(p,v){const k=p.split('/');let o=d;for(const x of k.slice(0,-1))o=o[x]??={};o[k.at(-1)]=v;setTimeout(()=>l.forEach(f=>f(d)))},on(f){l.add(f);setTimeout(()=>f(d));return()=>l.delete(f)}}}
function netStore(g){const b=net;return{set:(p,v)=>b.set(`games/${g}/${p}`,v).catch(()=>{}),on:f=>b.val(`games/${g}`,f)}}
function begin(game,es,auto){if(play)return;if(game!=='odd'&&es.length<2)return;const pl=es.map(e=>e.id),local=es.every(e=>e.me||e.bot),gid='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);closeAll();
  const data={t:game,pl,nm:es.map(e=>e.r.n),fc:es.map(e=>e.r.l),st:local||auto?'play':'wait',c:Date.now()};
  for(const e of es)if(e.bot)e.busy=1;if(local){const s=localStore();attach(gid,s,data,es);if(!auto){const o=es[1];me.tg.copy(me.pos);if(Math.hypot(o.pos.x-me.pos.x,o.pos.z-me.pos.z)>2.4)o.tg.set(me.pos.x+1.75,0,me.pos.z)}for(const k in data)s.set(k,data[k]);return}
  const s=netStore(gid);net.set('games/'+gid,data).then(()=>{}).catch(()=>{});attach(gid,s,data,es);for(const e of es)if(!e.me&&!e.bot)net.set(`inv/${e.id}/${UID}`,{g:gid,t:game,n:ST.name,a:auto?1:0}).catch(()=>{});
  if(!auto){const o=es[1];panel(`<div class="hd"><img src="${face(o.r.l)}" alt=""><div><h2>מחכים לתשובה של ${esc(o.r.n)}</h2><p class="sm">${GAMES[game].icon} ${GAMES[game].name}</p></div></div><button class="btn pale" data-a="cancel">ביטול</button>`);play.to=setTimeout(()=>{if(play&&play.st==='wait'){toast(`<p class="sm">${esc(o.r.n)} עוד לא כאן. אפשר להזמין מישהו אחר.</p>`);endPlay(true)}},25000)}}
function invited(from,v){if(v&&v.t==='visit'&&v.g&&!hidden.has(from))return visitAsk(from,v);if(!v||!v.g||!GAMES[v.t]||hidden.has(from)){net.remove(`inv/${UID}/${from}`);return}const e=ents.get(from);net.remove(`inv/${UID}/${from}`);const s=netStore(v.g);
  if(play||party){s.set('st','busy');return}if(v.a){closeAll();attach(v.g,s,null,[]);return}
  SND.msg();speak(`${v.n} רוצה לשחק איתך ${GAMES[v.t].name}`);$('.inv')?.remove();const t=toast(`${e?`<img src="${face(e.r.l)}" alt="">`:''}<div><b>${esc(e?e.r.n:v.n)}</b><br>${GAMES[v.t].icon} ${GAMES[v.t].name}?</div><button class="btn mint" data-y>כן!</button><button class="btn pale" data-n>לא</button>`,0,'inv');
  const done=()=>{clearTimeout(tm);off();t.remove()};const tm=setTimeout(done,24000);const off=s.on(d=>{if(d===null||d&&(d.left||d.st==='no'))done()});
  $('[data-y]',t).onclick=()=>{done();closeAll();const o=ents.get(from);if(o){me.tg.set(o.pos.x+(me.pos.x>=o.pos.x?1.75:-1.75),0,o.pos.z);sendPos(1)}s.set('st','play');attach(v.g,s,null,[])};$('[data-n]',t).onclick=()=>{done();s.set('st','no')}}
function attach(gid,store,data){play={gid,store,g:0,sts:{},pl:data?data.pl:[],st:data?data.st:'',t0:time};upd({b:1,pad:house?30:0});me.r.b=1;play.off=store.on(d=>onGame(d))}
function onGame(d){const P=play;if(!P)return;if(!d||!d.pl){if(P.seen)endPlay();return}P.seen=1;P.d=d;const was=P.st;P.st=d.st;P.pl=Object.values(d.pl);P.me=P.pl.indexOf(UID);if(P.me<0)return endPlay();
  if(d.st==='no'||d.st==='busy'){toast(`<p class="sm">${esc(d.nm[1-P.me])} ${d.st==='busy'?'באמצע משחק אחר':'לא כרגע'}. אפשר לנסות שוב אחר כך.</p>`);return endPlay()}
  if(d.st!=='play')return;if(!P.on){P.on=1;clearTimeout(P.to);net&&P.pl.some(i=>i[0]==='u'&&i!==UID)&&net.disc(`games/${P.gid}/left/${P.me}`,1);for(const i of P.pl){const e=ents.get(i);if(e?.bot){e.busy=1;e.goal=null;e.follow=0}}seat(P);SND.pop();speak(GAMES[d.t].name+'. '+GAMES[d.t].how);P.names=Object.values(d.nm).map((n,i)=>i===P.me?'אני':n);P.fc=Object.values(d.fc).map(face);for(const i of P.pl)if(i!==UID){const n=ents.get(i)?.r.n;if(n&&!ST.friends.includes(i[0]==='z'?'':n)&&i[0]!=='z'){ST.friends.push(n);save()}}}
  draw()}
function seat(P){const n=P.pl.length,p=house?null:PADS.find(p=>onPad(me,p));if(!p)return;P.spot=p;P.pl.forEach((id,i)=>{const e=ents.get(id);if(!e||!(e.me||e.bot))return;if(n>2){const a=(i-(n-1)/2)*(n>3?.78:.95);e.tg.set(p.x+Math.sin(a)*1.9,0,p.z-Math.cos(a)*1.5+.5)}else e.tg.set(p.x+(i?.9:-.9),0,p.z)});sendPos(1)}
function ctx(P){const d=P.d,g=P.g;return{me:P.me,kid:DIM==='hadar',n:P.pl.length,g,seed:(d.c%1e9)+g*131,names:P.names.map(esc),faces:P.fc,left:d.left||{},mv:k=>{const o={},m=d.mv?.[g+'_'+k];for(const i in m||{})if(m[i]!=null)o[i]=m[i];return o},send:(k,v)=>P.store.set(`mv/${g}_${k}/${P.me}`,v),draw:()=>{if(play===P)draw()}}}
function panel(h){$('.sheet',ui)?.remove();$('.dock')?.style.setProperty('display','none');const s=document.createElement('div');s.className='sheet play';s.innerHTML=h;ui.append(s);return s}
function draw(){const P=play,d=P.d,G=GAMES[d.t];
  while(d.again&&d.again[P.g]&&P.pl.every((_,i)=>d.again[P.g][i])){P.g++;P.ov=0}
  const c=ctx(P),st=P.sts[P.g]??={},gone=P.pl.map((_,i)=>i).filter(i=>i!==P.me&&c.left[i]);const V=G.view(c,st),over=V.over!==undefined,two=P.pl.length===2;
  const quit=gone.length&&(two||P.pl.length-gone.length<2);const sc=V.score;let msg=V.msg||'';
  if(over){const w=V.over,win=Array.isArray(w)?w.includes(P.me):w===P.me;msg=w===-1?'תיקו! שניכם אלופים':Array.isArray(w)?(win?'נשארת בפנים! ניצחון! 🎉':`הניצחון של ${w.map(i=>c.names[i]).join(' ושל ')}!`):win?'ניצחת! 🎉':`הניצחון של ${c.names[w]}!`;if(!P.ov){P.ov=1;if(win||w===-1){SND.win();confetti();emote('dance')}else{SND.lose()}for(const i of P.pl){const e=ents.get(i);if(e&&e.bot)e.mini.emote((Array.isArray(w)?w.includes(P.pl.indexOf(i)):w===P.pl.indexOf(i))?'dance':'sad')}speak(msg.replace('🎉',''))}}
  else if(quit)msg=`${c.names[gone[0]]} כבר לא כאן. המשחק נגמר`;
  const tm=d.t==='chess'&&two&&inTour(P.pl)||P.tm;if(tm)P.tm=1;if(tm&&!P.tr&&(over||quit)){P.tr=1;tourResult(P.pl,over?V.over:1-gone[0],c)}if(tm&&V.over===-1)msg=`תיקו! לפי הכלים שנשארו, ${tieBreak(c)===P.me?'עולים שלב! 🎉':c.names[1-P.me]+' בשלב הבא'}`;
  if(V.pop&&P.pk!==P.g+'.'+st.seen){P.pk=P.g+'.'+st.seen;SND.pt();emote('jump')}
  const ag=d.again?.[P.g]?.[P.me];
  const h=`<div class="hd"><div><h2>${G.icon} ${G.group?`מ־${P.pl.length} יוצא 1`:G.name}</h2></div><button class="x" data-a="quit" aria-label="יציאה מהמשחק">✕</button></div>${two?`<div class="sc">${[P.me,1-P.me].map(i=>`<div class="${V.turn===i?'t':''}"><img src="${P.fc[i]}" alt=""><span>${c.names[i]}</span>${sc?`<u>${sc[i]}</u>`:''}</div>`).join('')}</div>`:''}<p class="msg">${msg}</p>${V.html}${over||quit?`<div class="endr">${quit||tm?'':ag?'<p class="msg">מחכים לתשובה…</p>':'<button class="btn mint" data-a="again">עוד פעם!</button>'}<button class="btn pale" data-a="quit">לפגוש עוד ממדונים</button></div>`:''}`;
  let s=$('.sheet.play',ui);if(!s||!P.sh){s=panel('');P.sh=1}if(s._h!==h){const y=s.scrollTop;s._h=h;s.innerHTML=h;s.scrollTop=y}
  $$('[data-v]',s).forEach(b=>b.onclick=()=>{SND.tap();$$('[data-v]',s).forEach(x=>{x.onclick=null});c.send(V.key,V.val?V.val(+b.dataset.v):+b.dataset.v)});const f=$('[data-fast]',s);if(f)f.onpointerdown=e=>{e.preventDefault();f.onpointerdown=null;V.fast()};V.bind?.(s);
  // מהלכים של דמויות מחשב
  const drv=P.pl.findIndex((id,i)=>id[0]==='u'&&!c.left[i])===P.me;if(!over&&drv)P.pl.forEach((id,i)=>{const e=ents.get(id);if(!e||!e.bot||P['b'+i])return;const m=G.bot(c,i);if(m){P['b'+i]=1;setTimeout(()=>{P['b'+i]=0;if(play!==P)return;P.store.set(`mv/${P.g}_${m[0]}/${i}`,m[1]);},(m[2]||700)+Math.random()*700)}});
  else if(over&&drv)P.pl.forEach((id,i)=>{const e=ents.get(id);if(e?.bot&&ag&&!d.again[P.g][i])P.store.set(`again/${P.g}/${i}`,1)})}
function endPlay(tell){const P=play;if(!P)return;if(P.tm&&!P.tr&&tell&&P.d&&P.d.st==='play'){P.tr=1;tourResult(P.pl,1-P.me,null)}play=null;clearTimeout(P.to);P.off&&P.off();for(const s of Object.values(P.sts)){clearTimeout(s.tm);clearTimeout(s.a);clearTimeout(s.z)}
  for(const i of P.pl){const e=ents.get(i);if(e){e.faceTo=null;if(e.bot){e.busy=0;e.nx=time+1+Math.random()*3}}}
  if(net&&P.pl.some(i=>i[0]==='u'&&i!==UID)){const g=P.gid,l=P.d?.left||{};net.undisc(`games/${g}/left/${P.me}`);if(P.pl.every((id,i)=>i===P.me||l[i]||id[0]==='z')||P.st==='no'||P.st==='busy')net.remove('games/'+g);else if(P.me>=0&&P.me!=null)net.set(`games/${g}/left/${P.me}`,1).catch(()=>{});else net.remove('games/'+g)}
  if(mode==='world'){upd({b:0,pad:house?30:0});closeAll();const p=house?null:PADS.find(p=>onPad(me,p));if(p){const dx=-p.x,dz=2.5-p.z,l=Math.hypot(dx,dz)||1;go(p.x+dx/l*(p.r+1.1),p.z+dz/l*(p.r+1.1))}}}
function emote(i){me.mini.emote(i);upd({e:{i,k:Math.random().toString(36).slice(2,6)}})}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<46;i++){const c=document.createElement('i');c.className='conf';c.style.cssText=`left:${W/2}px;top:${Hh*.38}px;background:${PAL[i%11]}`;document.body.append(c);const a=Math.random()*6.3,v=120+Math.random()*260;c.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v-120}px) rotate(${v}deg)`,opacity:1,offset:.45,easing:'ease-in'},{transform:`translate(${Math.cos(a)*v*1.25}px,${Hh*.7}px) rotate(${v*4}deg)`,opacity:0}],{duration:1500+Math.random()*700,easing:'ease-out'}).onfinish=()=>c.remove()}}

// ================= מגע =================
const ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),0),v2=new T.Vector2();
function pick(x,y){v2.set(x/W*2-1,1-y/Hh*2);ray.setFromCamera(v2,cam);const p=new T.Vector3();return ray.ray.intersectPlane(pl,p)}
function hit(x,y){let b=null,bd=1e9;for(const e of people()){for(const [dy,rr] of [[.35,.5],[1,.6],[1.5,.45]]){worldPos.set(e.pos.x,e.pos.y+dy+e.mini.in.position.y,e.pos.z);const z=cam.position.distanceTo(worldPos);worldPos.project(cam);const px=(worldPos.x+1)/2*W,py=(1-worldPos.y)/2*Hh,r=Math.max(rr*Hh/(2*Math.tan(cam.fov*Math.PI/360)*z),24),d=Math.hypot(px-x,py-y);if(d<r&&z-.5<bd){bd=z;b=e}}}return b}
const cv=$('#c'),pts=new Map();let pinch=0;
cv.addEventListener('pointerdown',e=>{document.activeElement?.blur?.();cv.setPointerCapture?.(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);hold=null;return}
  if(ed)return edDown(e);
  if(mode==='home'){if(path.length)return;if(hit(e.clientX,e.clientY)){me.mini.emote(['jump','wave','dance','spin'][Math.random()*4|0]);SND.pop()}else if(!$('.sheet',ui)){touchItem(home,e.clientX,e.clientY);const p=pick(e.clientX,e.clientY);if(p){me.faceTo=null;me.tg.copy(home.fix(new T.Vector3(p.x,0,p.z)))}}return}
  if(mode!=='world')return;if(play)return;if($('.ems',ui))$('.ems',ui).hidden=true;const h=party?null:hit(e.clientX,e.clientY);if(h&&h!==me)return openTalk(h.id);if(talk||$('.talk'))closeAll();if(h===me){emote('jump');SND.pop();return}if(house)touchItem(house.room,e.clientX,e.clientY);hold={x:e.clientX,y:e.clientY,t:time};const p=pick(e.clientX,e.clientY);if(p)go(p.x,p.z);setTimeout(()=>{if(hold)hold.move=1},220)});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;if(ed&&pts.size===1)return edMove(e);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)C.zoom=Math.min(1.7,Math.max(.6,(C.zoom||1)*pinch/d));pinch=d}else if(hold){hold.x=e.clientX;hold.y=e.clientY}});
for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,e=>{pts.delete(e.pointerId);hold=null;pinch=0;if(ed)edUp()});
cv.addEventListener('wheel',e=>{C.zoom=Math.min(1.7,Math.max(.6,(C.zoom||1)*(1+Math.sign(e.deltaY)*.08)))},{passive:true});
document.addEventListener('gesturestart',e=>e.preventDefault());

ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.k!==undefined)return void gateKey(d.k);if(ed){if(d.e)return edClick(b);if(d.f!==undefined){SND.tap();return edColor(d.f,+d.i)}}
  if(d.tab){tab=d.tab;SND.tap();$('.design').dataset.tab=tab;$$('.design .tabs button').forEach(x=>x.classList.toggle('on',x===b));b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});return opts()}
  if(d.f!==undefined){const i=+d.i;SND.tap();if(d.f==='petc'){ST.pet.c=i;petHome();save()}else if(d.f==='phc'){ST.pet.hc=i;petHome();save()}else{ST.look[d.f]=i;if(d.f==='t'&&i&&[5,6].includes(i)&&ST.look.h!==8)ST.look.h=0;if(d.f==='r'&&i&&ST.look.h&&![5,6,8].includes(ST.look.h))ST.look.h=0;if(d.f==='h'&&i&&i!==8&&[5,6].includes(ST.look.t))ST.look.t=0;refresh();if(!/c$/.test(d.f))me.mini.emote('jump')}
    const multi=!/c$/.test(d.f)||d.f==='c'||tab==='pet';if(multi||PARTS[tab])opts(1);return}
  if(d.ph!==undefined){ST.pet.h=+d.ph;if(ST.pet.hc===undefined)ST.pet.hc=11;save();petHome();SND.pop();return opts(1)}
  if(d.pet!==undefined){ST.pet.t=+d.pet;ST.pet.w=1;save();petHome();SND.pop();return opts(1)}
  if(d.em){SND.pop();return emote(d.em)}if(d.t){$('.toast',ui)?.remove();return openTalk(d.t)}
  if(d.s!==undefined){const to=talk;sayIt(+d.s,to);if(to)return talk?talkUI(to):0;closeAll();return askAll(+d.s)}
  if(d.c!==undefined){cat=+d.c;SND.tap();return talkUI(talk)}if(d.seg){seg=d.seg;SND.tap();return talkUI(talk)}
  if(d.p){return startParty(+d.p)}
  if(d.vp!==undefined){const m=(logs[talk]||[])[+d.vp];if(m&&m[3])playV(m[3]);return}
  if(d.g){const o=ents.get(talk);if(o){if(o.r.b||o.busy||o.r.pad>=20&&o.r.pad<30){toast(`<p class="sm">${esc(o.r.n)} באמצע משחק. עוד רגע אפשר לנסות שוב.</p>`);return}begin(d.g,[me,o])}return}
  switch(d.a){case'snd':ST.snd=ST.snd?0:1;save();b.textContent=ST.snd?'🔊':'🔇';if(!ST.snd)window.speechSynthesis?.cancel();break;
    case'enter':enter();break;case'design':SND.tap();designUI('b');break;case'pet':SND.tap();designUI('pet');break;case'room':SND.tap();roomUI();break;case'host':enter(1);break;case'hinv':SND.tap();inviteUI();break;case'hout':leaveHouse();break;case'hask':{const o=ents.get(talk);if(o)askHome(o)}break;
    case'dice':{const n=randLook();ST.look=n;refresh();me.mini.emote('spin');SND.pop();opts(1);break}
    case'petgo':ST.pet.w=ST.pet.w?0:1;save();SND.tap();opts(1);break;
    case'done':ST.name=cleanName($('#nm').value);if(!ST.name){$('.field').classList.remove('bad');void b.offsetWidth;$('.field').classList.add('bad');$('#nm').focus();speak('איך קוראים לך?');break}save();SND.win();tj++;me.mini.emote('dance');me.lb.firstChild.textContent=ST.name;homeUI();break;
    case'home':goHome();break;case'close':draft='';closeAll();break;case'send':sendText();break;case'ems':{const e=$('.ems',ui);e.hidden=!e.hidden;SND.tap();break}case'games':partyMenu();break;case'pout':endParty();break;case'tour':SND.tap();tourUI();break;case'tjoin':tourJoin();break;case'tout':tourLeave();break;case'tbot':tourBot();break;case'tgo':tourGo();break;case'tnew':tourNew();break;case'pnew':closeAll();huntNew();break;case'mic':break;case'sayall':SND.tap();talk=null;seg='say';talkUI(null);break;
    case'hide':{const o=ents.get(talk);if(o){SND.tap();const id=o.id,n=o.r.n;const q=sheet(`<div class="hd"><img src="${face(o.r.l)}" alt=""><div><h2>לחסום את ${esc(n)}?</h2></div></div><p class="sm">לא נראה ולא נשמע יותר את ${esc(n)}, ולא נקבל הודעות והזמנות. אפשר לבטל מתי שרוצים.</p><div class="endr"><button class="btn mint" data-no>לא, חזרה</button><button class="btn hot" data-yes>🙈 לחסום</button></div>`);speak('לחסום את '+n+'?');
        $('[data-no]',q).onclick=()=>{closeAll();openTalk(id)};$('[data-yes]',q).onclick=()=>{block(id,n);closeAll();count();const t=toast(`<p class="sm">חסמת את ${esc(n)}.</p><button class="btn pale" data-un>ביטול</button>`,8000);$('[data-un]',t).onclick=()=>{unblock(id.slice(0,9));t.remove();count()}}}break}
    case'blocked':blockedUI();break;
    case'cancel':case'quit':endPlay(true);break;case'again':if(play){SND.tap();play.store.set(`again/${play.g}/${play.me}`,1)}break}});

// מקלדת הטלפון: מרימים את החלון מעליה
if(window.visualViewport){const f=()=>{const v=visualViewport,b=Math.max(0,innerHeight-v.height-v.offsetTop);const k=b>90;ui.style.bottom=k?b+'px':'';ui.style.top=k?v.offsetTop+'px':'';document.body.classList.toggle('kb',k)};visualViewport.addEventListener('resize',f);visualViewport.addEventListener('scroll',f)}
document.addEventListener('visibilitychange',()=>{last=performance.now();if(!document.hidden&&mode==='world')for(const e of ents.values())if(!e.bot){e.pos.set(e.tg.x,e.pos.y,e.tg.z);e.walk=0}});
window.__M={PADS,V,CH,enterHouse,leaveHouse,roomUI,encRoom,decRoom,doorOf,get house(){return house},get home(){return home},get ed(){return ed},startParty,endParty,voiceIn,logs,get s(){return{party,tour,tourOver,canVoice,AC,mode,practice,ents,me,play,talk,C,slow,info:R.info.render,hidden}},begin,openTalk,go,startWorld,startNet,ST,goHome,cam};
requestAnimationFrame(loop);
if(!CODE&&!PRACT){startGate();speak(DIM==='h3'?'מה הקוד?':'מה הקוד של הגן?')}else{startHome(!ST.name);if(!ST.name)speak('בואו נעצב ממדון!')}
