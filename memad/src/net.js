// שכבת הרשת: Firebase באתר, או localStorage לבדיקות (‎?net=local, כמה לשוניות)
const V='10.12.2'; // הספרייה יושבת ב-lib/ כדי לא להיות תלויים בשרת חיצוני
const got={};const load=src=>got[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete got[src];s.remove();no(new Error('script'))};document.head.append(s)});
const limit=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms))]);
let app;async function fb(cfg,base){await limit((async()=>{await load('../lib/firebase-app-compat.js?'+V);await load('../lib/firebase-database-compat.js?'+V)})(),12000);
  app??=firebase.initializeApp(cfg,'memad');const db=app.database(),r=p=>db.ref(base+'/'+p),no=()=>{};
  return{set:(p,v)=>r(p).set(v),update:(p,v)=>r(p).update(v),remove:p=>r(p).remove().catch(no),once:p=>r(p).once('value').then(s=>s.val()),
    child(p,a,c,x){const q=r(p),A=s=>a(s.key,s.val()),C=s=>c(s.key,s.val()),X=s=>x(s.key);q.on('child_added',A);q.on('child_changed',C);q.on('child_removed',X);return()=>{q.off('child_added',A);q.off('child_changed',C);q.off('child_removed',X)}},
    val(p,f){const q=r(p),h=s=>f(s.val());q.on('value',h);return()=>q.off('value',h)},disc:(p,v)=>{try{r(p).onDisconnect().set(v===undefined?null:v)}catch(e){}},undisc:p=>{try{r(p).onDisconnect().cancel()}catch(e){}},
    conn(f){const q=db.ref('.info/connected'),h=s=>f(!!s.val());q.on('value',h);return()=>q.off('value',h)}}}
function local(base){const KEY='memad-net',get=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}},ls=new Set();
  const walk=(t,p)=>p.split('/').reduce((o,k)=>o&&o[k],t),full=p=>base+'/'+p;
  const fire=()=>{const t=get();ls.forEach(f=>f(t))};addEventListener('storage',e=>{if(e.key===KEY)fire()});
  const put=(p,v)=>{const t=get(),ks=full(p).split('/');let o=t;const st=[];for(const k of ks.slice(0,-1)){st.push([o,k]);o=o[k]=o[k]&&typeof o[k]==='object'?o[k]:{}}const l=ks.at(-1);if(v==null)delete o[l];else o[l]=v;for(const [a,k] of st.reverse())if(!Object.keys(a[k]).length)delete a[k];localStorage.setItem(KEY,JSON.stringify(t));setTimeout(fire)};
  const dc={};addEventListener('pagehide',()=>{for(const p in dc)put(p,dc[p])});
  return{set:async(p,v)=>put(p,v),update:async(p,v)=>{for(const k in v)put(p+'/'+k,v[k])},remove:async p=>put(p,null),once:async p=>walk(get(),full(p))??null,
    child(p,a,c,x){let old={};const f=t=>{const n=walk(t,full(p))||{};for(const k in old)if(!(k in n))x(k);for(const k in n){const s=JSON.stringify(n[k]);if(!(k in old))a(k,n[k]);else if(old[k]!==s)c(k,n[k])}old=Object.fromEntries(Object.entries(n).map(([k,v])=>[k,JSON.stringify(v)]))};ls.add(f);f(get());return()=>ls.delete(f)},
    val(p,f){let o;const h=t=>{const v=walk(t,full(p))??null,s=JSON.stringify(v);if(s!==o){o=s;f(v)}};ls.add(h);h(get());return()=>ls.delete(h)},disc(p,v){dc[p]=v===undefined?null:v},undisc(p){delete dc[p]},conn(f){f(true)}}}
export async function connect(cfg,code,isLocal){const base='worlds/'+code;const b=isLocal?local(base):await fb(cfg,base);
  await limit(b.once('players'),9000);return b}
// השרת סירב = הקוד לא נכון (ולא תקלת רשת)
export const denied=e=>/permission[_ ]denied/i.test((e&&(e.code+' '+e.message))||''); // אם אין הרשאה או רשת – נזרקת שגיאה ועוברים לאימון
