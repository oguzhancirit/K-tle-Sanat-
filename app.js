{
/* ---------- program ---------- */
const P={
 sali:{name:'Salı',focus:'Göğüs · Arka kol · Bacak',ex:[
  ['incline','Incline Machine Chest Press',2,8,'L'],['mcp','Machine Chest Press',2,8,'L'],['fly','Chest Fly',2,10,'L'],
  ['pushdown','Pushdown',2,8,'L'],['ohe','Overhead Extension',2,8,'S'],['squat','Squat',2,12,'S'],['dips','Dips',2,8,'S']]},
 persembe:{name:'Perşembe',focus:'Sırt · Ön kol · Bacak',ex:[
  ['lat','Lat Pulldown',2,8,'L'],['vbar','V-Bar Pulldown',2,8,'L'],['cablerow','Cable Row',2,8,'L'],['csrow','Chest Supported Row',2,8,'L'],
  ['legext','Leg Extension',2,15,'S'],['incurl1','Incline Dumbbell Curl',2,8,'S'],['hammer','Hammer Curl',2,8,'S'],['incurl2','Incline Dumbbell Curl',2,8,'S','İkinci tur']]},
 pazar:{name:'Pazar',focus:'Omuz · Bacak · Kol',ex:[
  ['shpress','Shoulder Press',2,12,'S'],['lateral','Lateral Raise',4,20,'S'],['rfly','Bent-Over Reverse Fly',2,20,'S'],
  ['front','Ön Omuz Açış',2,15,'S'],['shrug','Shrug',2,10,'S'],['legcurl','Lying Leg Curl',2,15,'S']]}
};
const ARM=[['kol-pushdown','Pushdown'],['kol-incurl','Incline Dumbbell Curl'],['kol-hammer','Hammer Curl'],['kol-ohe','Overhead Extension']];
/* 3. haftadan itibaren Pazar kol hareketi her hafta değişir: tek hafta arka kol, çift hafta ön kol */
const ARM_FROM=3;
const ARM2=[['kol-kickback','Cable Kickback'],['kol-cablecurl','Cable Bar Biceps Curl']];
const armOf=w=>w>=ARM_FROM?ARM2[((w-1)%2+2)%2]:ARM[((w-1)%4+4)%4];
const REST={L:[180,300],S:[60,120]};
const DAYS=['sali','persembe','pazar'];
const DCOL={sali:'var(--red)',persembe:'var(--blue)',pazar:'var(--yel)'};
const DHEX={sali:'#D3263A',persembe:'#1E4FD6',pazar:'#F5C400'};
const DON={sali:'#fff',persembe:'#fff',pazar:'#141413'};
/* Perşembe ikinci Incline Curl, 3. haftadan itibaren Cable Bar Biceps Curl */
const CC_FROM=3;
function plan(d,w){
  const a=P[d].ex.map(e=>({id:e[0],name:e[1],sets:e[2],reps:e[3],rest:REST[e[4]],tag:e[5]||''}));
  if(d==='persembe'&&w>=CC_FROM){const i=a.findIndex(e=>e.id==='incurl2');if(i>=0)a[i]={id:'cablecurl',name:'Cable Bar Biceps Curl',sets:2,reps:8,rest:REST.S,tag:''}}
  if(d==='pazar'){const r=armOf(w);a.push({id:r[0],name:r[1],sets:2,reps:8,rest:REST.S,tag:'Kol rotasyonu'})}
  return a;
}
const ALL=(()=>{const m=new Map();for(const d of DAYS)for(const e of plan(d,1).concat(d==='persembe'?plan(d,CC_FROM):[],d==='pazar'?[2,3,4,ARM_FROM,ARM_FROM+1].map(k=>plan('pazar',k).slice(-1)[0]):[])){if(!m.has(e.id))m.set(e.id,{...e,d})}return m})();
function exLabel(id){const e=ALL.get(id);if(!e)return id;if(id==='incurl1')return 'Incline Curl (1)';if(id==='incurl2')return 'Incline Curl (2)';if(id.startsWith('kol-'))return 'Kol · '+e.name;return e.name}

/* ---------- icons ---------- */
const sv=(d,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||2.2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={
  today:sv('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>'),
  chart:sv('<path d="M4 19V5"/><path d="M4 19h16"/><path d="m7 15 4-4 3 3 5-6"/>'),
  gear:sv('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
  play:sv('<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>'),
  arrow:sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  check:sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>',3),
  x:sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  minus:sv('<path d="M5 12h14"/>',3),
  plus:sv('<path d="M12 5v14M5 12h14"/>',3),
  dots:sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  star:sv('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="currentColor" stroke="none"/>'),
  menu:sv('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  back:sv('<path d="M15 5l-7 7 7 7"/>'),
  chev:sv('<path d="m6 9 6 6 6-6"/>'),
  list:sv('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>'),
};

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>typeof v==='number'&&isFinite(v)?v:null;
const fk=n=>n==null?'—':String(Math.round(n*100)/100).replace('.',',');
const DAY=864e5;
const M=()=>window.Motion||null;
function ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function mon(d){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function pd(s){const a=String(s).split('-').map(Number);return new Date(a[0],a[1]-1,a[2])}
function guessWeek(){return Math.max(1,1+Math.round((mon(new Date())-new Date(2026,11,14))/(7*DAY)))}
function fmtT(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function fmtClk(ms){const s=Math.max(0,Math.floor(ms/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),z=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+z:m+':'+z}
function fmtDur(ms){const m=Math.round(ms/6e4);if(m<1)return '1 dk\'dan kısa';if(m<60)return m+' dk';return Math.floor(m/60)+' sa '+(m%60)+' dk'}
function restTxt(r){return r[0]/60+'–'+r[1]/60+' dk'}
function ago(t){if(!t)return null;const d=Math.floor((Date.now()-t)/DAY);return d<=0?'bugün':d===1?'dün':d+' gün önce'}

/* ---------- state ---------- */
const K='kutle-sanati-defter';
const KB='kutle-sanati-son-yedek';
let S={s:{},cfg:null};
try{const j=JSON.parse(localStorage.getItem(K)||'null');if(j&&typeof j==='object'&&j.s)S={s:j.s||{},cfg:j.cfg||null}}catch(e){}
/* Geçiş: 3. haftadan itibaren Perşembe seanslarında ikinci curl kaydı cablecurl'e taşınır; eski haftalar olduğu gibi kalır */
(()=>{let ch=false;for(const x of Object.values(S.s)){if(!x||x.d!=='persembe'||!(x.w>=CC_FROM))continue;let c=false;
  if(x.ex&&x.ex.incurl2&&!x.ex.cablecurl){x.ex.cablecurl=x.ex.incurl2;delete x.ex.incurl2;c=true}
  if(Array.isArray(x.order)){const o=x.order.map(id=>id==='incurl2'?'cablecurl':id);if(!o.includes('cablecurl'))o.push('cablecurl');if(o.join()!==x.order.join()){x.order=o;c=true}}
  if(c){x.u=Date.now();ch=true}}
  for(const x of Object.values(S.s)){if(!x||x.d!=='pazar'||!(x.w>=ARM_FROM))continue;const nw=armOf(x.w)[0];let c=false;
    for(const [old] of ARM){if(x.ex&&x.ex[old]&&!x.ex[nw]){x.ex[nw]=x.ex[old];delete x.ex[old];c=true}
      if(Array.isArray(x.order)&&x.order.includes(old)){x.order=x.order.map(id=>id===old?nw:id);c=true}}
    if(Array.isArray(x.order)&&!x.order.includes(nw)){x.order.push(nw);c=true}
    if(c){x.u=Date.now();ch=true}}
  if(ch)try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}})();
function keep(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
const V={v:'home',day:null,sid:null,edit:false,rep:null,repKey:'',ex:'incline',wkDraft:null,pd:null,pm:'m',fresh:null,met:'kg',sel:null,extra:null};
const setKg=(e,i)=>e&&Array.isArray(e.k)&&num(e.k[i])!=null?e.k[i]:e?e.kg:null;
function setCmp(kg,r,pv,i){if(!pv||pv.r[i]==null)return 'new';const pk=setKg(pv,i);if(kg>pk)return 'up';if(kg<pk)return 'dn';return r>pv.r[i]?'up':r<pv.r[i]?'dn':'eq'}
const CMPL={up:'geçen haftadan iyi',eq:'geçen haftayla aynı',dn:'geçen haftanın altında',new:'karşılaştırma yok'};
let U=[];

function curWeek(){if(!S.cfg)return V.wkDraft??guessWeek();return Math.max(1,S.cfg.aw+Math.round((mon(new Date())-pd(S.cfg.am))/(7*DAY)))}
const sid=(w,d)=>'w'+w+'-'+d;
function ses(id){const x=S.s[id];return x&&!x.del?x:null}
function hasSets(x){return !!x&&Object.values(x.ex||{}).some(e=>e&&Array.isArray(e.r)&&e.r.length)}
function isDone(w,d){const x=ses(sid(w,d));return !!x&&x.st==='done'&&hasSets(x)}
function liveSes(){return Object.values(S.s).find(x=>x&&!x.del&&x.st==='live')||null}
function ent(x,id){x.ex=x.ex||{};if(!x.ex[id])x.ex[id]={kg:null,r:[],skip:false,done:false};return x.ex[id]}
function exDone(x,id){const e=x.ex&&x.ex[id];return !!e&&(e.done||e.skip)}
function before(x,w,di){const xi=DAYS.indexOf(x.d);return x.w<w||(x.w===w&&xi<di)}
function prev(id,w,d){
  let best=null;const di=DAYS.indexOf(d);
  for(const x of Object.values(S.s)){
    if(!x||x.del)continue;const e=x.ex&&x.ex[id];
    if(!e||!Array.isArray(e.r)||!e.r.length||num(e.kg)==null)continue;
    const xi=DAYS.indexOf(x.d);
    if(before(x,w,di)){if(!best||x.w>best.w||(x.w===best.w&&xi>best.di))best={w:x.w,di:xi,kg:e.kg,r:e.r.slice(),k:Array.isArray(e.k)?e.k.slice():null}}
  }
  return best;
}
const maxKg=e=>Math.max(...e.r.map((_,i)=>num(setKg(e,i))||0));
const topKg=(e,n)=>Math.max(...e.r.slice(0,n||e.r.length).map((_,i)=>num(setKg(e,i))||0));
const eVol=e=>e.r.reduce((a,r,i)=>a+r*(num(setKg(e,i))||0),0);
/* "20 kg × 6 / 5 · 10 kg × 5": ardışık aynı kilolu setler gruplanır */
function fmtSets(e){const g=[];e.r.forEach((r,i)=>{const k=setKg(e,i);const l=g[g.length-1];if(l&&l.k===k)l.r.push(r);else g.push({k,r:[r]})});return g.map(o=>`${fk(o.k)} kg × ${o.r.join(' / ')}`).join(' · ')}
function record(id,w,d){let m=null;const di=DAYS.indexOf(d);for(const x of Object.values(S.s)){if(!x||x.del||!before(x,w,di))continue;const e=x.ex&&x.ex[id];if(!e||!Array.isArray(e.r)||!e.r.length)continue;const k=maxKg(e);if(m==null||k>m)m=k}return m}
function cmp(cur,pv,sets){
  if(!cur||!cur.r||!cur.r.length||num(cur.kg)==null)return 'none';
  if(!pv)return 'new';
  const ck=maxKg(cur),pk=maxKg(pv);if(ck>pk)return 'up';if(ck<pk)return 'dn';
  const a=eVol(cur),b=eVol(pv);
  return a>b?'up':a<b?'dn':'eq';
}
function suggest(){
  const live=liveSes();const w=curWeek();
  if(live)return {w:live.w,d:live.d};
  const td={2:'sali',4:'persembe',0:'pazar'}[new Date().getDay()];
  if(td&&!isDone(w,td))return {w,d:td};
  const n=DAYS.find(d=>!isDone(w,d));return {w,d:n||'pazar',all:!n};
}

/* ---------- save, undo, sync ---------- */
function save(x){x.u=Date.now();S.s[x.id]=x;keep();queue(x.id)}
function act(x,fn,msg){U.push(JSON.stringify(x));if(U.length>50)U.shift();fn(x);save(x);render();if(msg)toast(msg,true)}
function undo(){const p=U.pop();if(!p){toast('Geri alınacak bir şey yok');return}const x=JSON.parse(p);delete x.del;save(x);V.sid=x.id;V.v=x.st==='done'&&!V.edit?'sum':'work';V.repKey='';render();toast('Geri alındı')}

let db=null,cloud='wait',firstLog=false,firstCfg=false,q=new Set(),busy=false,qt=null;const R={};let Rcfg=null;
function setCloud(s){cloud=s;const el=$('#cloud');if(el)el.outerHTML=cloudHtml()}
function cloudHtml(){const t={ok:'Hesabınla eşleşti',wait:'Hesapla eşleşiyor…',local:'Kayıtlar bu cihazda',err:'Hesaba yazılamadı, kayıtlar cihazda'}[cloud];return `<span class="cloud ${cloud==='ok'?'ok':cloud==='err'?'err':''}" id="cloud"><i></i>${t}</span>`}
function queue(id){if(!db)return;q.add(id);clearTimeout(qt);qt=setTimeout(flush,600)}
async function put(id){const doc=id==='cfg'?S.cfg:S.s[id];if(!doc)return;const ref=id==='cfg'?db.doc('state/cfg'):db.doc('log/'+id);await ref.set(JSON.parse(JSON.stringify(doc)))}
async function flush(){
  if(busy||!db)return;busy=true;
  try{while(q.size&&db){const id=q.values().next().value;q.delete(id);
    try{await put(id);setCloud('ok')}
    catch(e){
      if(e&&(e.code==='unavailable'||e.code==='resource_exhausted')){await new Promise(r=>setTimeout(r,900+Math.random()*900));try{await put(id);setCloud('ok')}catch(e2){q.add(id);setCloud('err');break}}
      else{q.add(id);setCloud('err');if(e&&['revoked','not_granted','capability_disabled','capability_removed'].includes(e.code))db=null;break}
    }}}
  finally{busy=false}
}
setInterval(()=>{if(q.size&&db)flush()},15000);
function validDoc(id,r){return r&&typeof r==='object'&&r.id===id&&typeof r.w==='number'&&DAYS.includes(r.d)&&r.ex&&typeof r.ex==='object'}
function softRender(){const a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'))return;render(true)}
function startSync(){
  const c=window.claude;if(!c||!c.use){setCloud('local');return}
  c.use('db').then(d=>{
    if(!d){setCloud('local');return}
    db=d;
    try{
      db.collection('log').onSnapshot(snap=>{
        let ch=false;
        for(const ds of snap.docs){const r=ds.data();R[ds.id]=(r&&r.u)||0;if(!validDoc(ds.id,r))continue;const l=S.s[ds.id];if(!l||(r.u||0)>(l.u||0)){S.s[ds.id]=JSON.parse(JSON.stringify(r));ch=true}}
        if(ch){keep();softRender()}
        if(!snap.metadata.fromCache){if(cloud!=='err')setCloud('ok');
          if(!firstLog){firstLog=true;setTimeout(()=>{for(const id in S.s){if(!(id in R)||(S.s[id].u||0)>R[id])queue(id)}},0)}}
      },()=>setCloud('err'));
      db.doc('state/cfg').onSnapshot(s=>{
        const r=s.exists?s.data():null;if(r)Rcfg=r.u||0;
        if(r&&typeof r.aw==='number'&&typeof r.am==='string'&&(!S.cfg||(r.u||0)>(S.cfg.u||0))){S.cfg={aw:r.aw,am:r.am,u:r.u||0};keep();softRender()}
        if(!s.metadata.fromCache&&!firstCfg){firstCfg=true;setTimeout(()=>{if(S.cfg&&(Rcfg==null||(S.cfg.u||0)>Rcfg))queue('cfg')},0)}
      },()=>{});
    }catch(e){setCloud('local')}
  }).catch(()=>setCloud('local'));
}

/* ---------- sound, haptics, screen ---------- */
let AC=null,beepNode=null;
function audioOn(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){AC=null}}
function scheduleBeep(sec){
  try{if(beepNode){beepNode.stop();beepNode=null}}catch(e){}
  if(!AC||sec<=0)return;
  try{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=880;const t=AC.currentTime+sec;
    g.gain.setValueAtTime(0,AC.currentTime);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.02);g.gain.setValueAtTime(.35,t+.18);g.gain.linearRampToValueAtTime(0,t+.22);
    g.gain.setValueAtTime(0,t+.3);g.gain.linearRampToValueAtTime(.35,t+.32);g.gain.setValueAtTime(.35,t+.5);g.gain.linearRampToValueAtTime(0,t+.55);
    o.connect(g).connect(AC.destination);o.start();o.stop(t+.6);beepNode=o}catch(e){}
}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
/* Antrenman sürerken ekran kararmasın */
let wake=null;
async function wakeSync(){
  const want=V.v==='work'&&!!liveSes()&&document.visibilityState==='visible';
  try{
    if(want&&!wake&&navigator.wakeLock){wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>{wake=null})}
    else if(!want&&wake){await wake.release();wake=null}
  }catch(e){wake=null}
}
document.addEventListener('visibilitychange',()=>{wakeSync();if(document.visibilityState==='visible')tick()});

/* ---------- drawings ---------- */
function arc(r1,r2,a0,a1){
  const p=(r,a)=>{const t=(a-90)*Math.PI/180;return [(r*Math.cos(t)).toFixed(2),(r*Math.sin(t)).toFixed(2)]};
  const la=a1-a0>180?1:0;const A=p(r2,a0),B=p(r2,a1),C=p(r1,a1),D=p(r1,a0);
  return `M${A[0]} ${A[1]}A${r2} ${r2} 0 ${la} 1 ${B[0]} ${B[1]}L${C[0]} ${C[1]}A${r1} ${r1} 0 ${la} 0 ${D[0]} ${D[1]}Z`;
}
/* Plakada yazının hizasında dolanan ince beyaz şerit; iki yazının olduğu yerde kesilir. lt/lb: yazı uzunlukları. */
const PR=88.5;
function ringArcs(lt,lb){const pad=7,ht=lt/2/84*180/Math.PI+pad,hb=lb/2/93*180/Math.PI+pad;
  const P=a=>{const t=a*Math.PI/180;return (PR*Math.cos(t)).toFixed(2)+' '+(PR*Math.sin(t)).toFixed(2)};
  const A=(a,b)=>b>a?`M${P(a)}A${PR} ${PR} 0 ${b-a>180?1:0} 1 ${P(b)}`:'';
  return [A(-90+ht,90-hb),A(90+hb,270-ht)]}
function plateRing(lt,lb){const [r,l]=ringArcs(lt,lb);return `<g class="pring" fill="none" stroke="rgba(255,255,255,.78)" stroke-width="2.2" stroke-linecap="butt"><path d="${r}"/><path d="${l}"/></g>`}
function fitPlateRing(){const sv=$('svg.plate');if(!sv)return;const a=sv.querySelector('.pt'),b=sv.querySelector('.pb'),g=sv.querySelectorAll('.pring path');
  if(!a||!b||g.length<2||!a.getComputedTextLength)return;try{const lt=a.getComputedTextLength(),lb=b.getComputedTextLength();if(!lt||!lb)return;const [r,l]=ringArcs(lt,lb);g[0].setAttribute('d',r);g[1].setAttribute('d',l)}catch(e){}}
function plateSvg(states,top,bottom){
  /* Döküm ağırlık plakası: dış dudak, düz yüz, kabartma yazı, yükseltilmiş göbek, halter deliği.
     Haftanın hareketleri yüzdeki ince halkada: yapılan gün renginde, sıradaki açık, atlanan boş. */
  const n=states.length,gap=3.2,seg=360/n;
  const segs=states.map((s,i)=>{const a0=i*seg+gap/2,a1=(i+1)*seg-gap/2;
    if(s==='s')return `<path d="${arc(60,66,a0,a1)}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1"/>`;
    const f=s==='d'?'var(--day)':s==='c'?'rgba(242,240,235,.75)':'rgba(255,255,255,.07)';return `<path d="${arc(60,66,a0,a1)}" fill="${f}"/>`}).join('');
  const T=(id,t,c,dy,k)=>`<text${k?` class="${k}"`:''} font-family="Big Shoulders Display,Impact,sans-serif" font-weight="800" font-size="13" letter-spacing="2" fill="${c}"${dy?` transform="translate(0 ${dy})"`:''}><textPath href="#${id}" startOffset="50%" text-anchor="middle">${esc(t)}</textPath></text>`;
  return `<svg class="plate" viewBox="-124 -124 248 248" aria-hidden="true">
<defs><radialGradient id="pf" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#222120"/><stop offset="1" stop-color="#121212"/></radialGradient>
<path id="rt" d="M-84 0A84 84 0 0 1 84 0"/><path id="rb" d="M-93 0A93 93 0 0 0 93 0"/></defs>
<circle cx="8" cy="12" r="115" fill="rgba(0,0,0,.2)"/>
<circle r="115" fill="#1b1a19"/>
<circle r="114" fill="none" stroke="#0a0a0a" stroke-width="2"/>
<path d="M-104 -46A114 114 0 0 1 46 -104" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="3" stroke-linecap="round"/>
<circle r="103" fill="url(#pf)" stroke="#0b0b0b" stroke-width="2.5"/>
<circle r="101" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="1"/>
${T('rt',top,'rgba(0,0,0,.65)',1)}${T('rt',top,'rgba(255,255,255,.6)',0,'pt')}
${T('rb',bottom,'rgba(0,0,0,.65)',1)}${T('rb',bottom,'rgba(255,255,255,.6)',0,'pb')}
${plateRing(String(top).length*10,String(bottom).length*10)}
${segs}
<circle r="44" fill="#1d1c1b" stroke="#0b0b0b" stroke-width="2.5"/>
<path d="M-38 -16A41 41 0 0 1 -16 -38" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2" stroke-linecap="round"/>
<circle r="30" fill="none" stroke="#0e0e0e" stroke-width="1.5"/>
<circle r="22" fill="#262524" stroke="#0b0b0b" stroke-width="2"/>
<circle r="15" fill="var(--day)" stroke="#080808" stroke-width="3"/>
</svg>`;
}
/* Hareketin kısa adı: iki+ kelime → ilk ve son kelimenin baş harfi (Lateral Raise → LR); tek kelime → ilk iki harf (Squat → SQ). Aynı gün içinde çakışırsa uzatılır. */
function abbr(names){
  const up=t=>t.toUpperCase();
  const ws=n=>String(n).replace(/\(.*?\)/g,'').split(/[\s\-]+/).filter(Boolean);
  const base=n=>{const w=ws(n);return w.length>1?up(w[0][0]+w[w.length-1][0]):up(w[0].slice(0,2))};
  const full=n=>{const w=ws(n);return w.length>1?up(w.map(x=>x[0]).join('')):up(w[0].slice(0,3))};
  let out=names.map(base);
  out=out.map((a,i)=>out.some((b,j)=>b===a&&names[j]!==names[i])?full(names[i]):a);
  const seen={};return out.map(a=>{if(out.filter(b=>b===a).length<2)return a;seen[a]=(seen[a]||0)+1;return a+seen[a]});
}
const PLC={up:'#86E0B0',eq:'#C9C5BC',dn:'#FF8A78'};
function barbellSvg(items){
  const W=420,H=176,cy=92,ph=144,pw=32,gap=5,n=items.length;
  const total=items.reduce((a,t)=>a+(t.t==='sk'?14:pw)+gap,0)-gap;
  const x0=Math.max(56,Math.round((W-total)/2+16));let x=x0;
  const ab=abbr(items.map(t=>t.name));
  const pl=items.map((t,i)=>{const sk=t.t==='sk';const w=sk?14:pw;const h=sk?96:ph;const y=cy-h/2;const fill=sk?'none':'#161616';const sc=PLC[t.t];
    const lbl=sk?'':`<text x="${x+w/2}" y="${y+24}" text-anchor="middle" class="plt">${esc(ab[i])}</text>`;
    const g=`<g class="pl"><title>${esc(t.name)}: ${t.t==='up'?'ağırlık arttı':t.t==='dn'?'ağırlık azaldı':t.t==='eq'?'ağırlık aynı':sk?'yapılmadı':'ilk kayıt'}</title><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}" stroke="${sk?'rgba(0,0,0,.35)':'#0b0b0b'}" stroke-width="${sk?2:2.5}"/>${sk?'':sc?`<rect x="${x+w/2-1.25}" y="${y-1.5}" width="2.5" height="9" fill="${sc}"/><rect x="${x+w/2-1.25}" y="${y+30}" width="2.5" height="${h-30+1.5}" fill="${sc}"/>`:`<rect x="${x+3}" y="${y+5}" width="3" height="${h-10}" rx="1.5" fill="rgba(255,255,255,.22)"/>`}${lbl}</g>`;
    x+=w+gap;return g}).join('');
  return `<svg class="bar" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Hareketler: yeşil ağırlık arttı, gri aynı, kırmızı azaldı">
<rect x="0" y="${cy-6}" width="${W}" height="12" rx="3" fill="#2a2928"/><rect x="0" y="${cy-6}" width="${W}" height="3" fill="rgba(255,255,255,.25)"/>
<rect x="${x0-22}" y="${cy-22}" width="16" height="44" rx="3" fill="#161616"/>${pl}
<ellipse cx="${(x0+x)/2}" cy="${cy+82}" rx="${Math.max(40,(x-x0)/2+20)}" ry="6" fill="rgba(0,0,0,.18)"/></svg>`;
}
const RR=36,RC=2*Math.PI*RR;
function dialSvg(){return `<svg viewBox="-44 -44 88 88" aria-hidden="true"><circle r="${RR}" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="9"/>
<circle class="ring" r="${RR}" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-dasharray="${RC.toFixed(1)}" stroke-dashoffset="${RC.toFixed(1)}" transform="rotate(-90)"/>
<line class="mark" stroke="currentColor" stroke-width="3"/></svg>`}

/* ---------- views ---------- */
function home(){
  const sg=suggest();const w=curWeek();const d=V.day||sg.d;const live=liveSes();
  const pl=plan(d,w);const x=ses(sid(w,d));
  const states=pl.map(e=>{if(!x)return '';const en=x.ex&&x.ex[e.id];if(en&&en.skip)return 's';if(en&&(en.done||(en.r&&en.r.length)))return 'd';if(x.st==='live'&&x.order&&x.order[x.i]===e.id)return 'c';return ''});
  const nd=states.filter(t=>t==='d').length;
  let btn,sub='';
  if(live&&live.d===d&&live.w===w){const cur=live.i>=0?ALL.get(live.order[live.i]):null;btn=`<button class="go" data-a="resume"><span>Devam et</span>${I.arrow}</button>`;
    sub=(cur?`Sıradaki: ${esc(cur.name)}`:'Hareketler bitti, seansı kapat')+(live.t0?` · <span id="hclk" class="num">${fmtClk(Date.now()-live.t0)}</span>`:'');if(live.rest){const left=live.rest.min-(Date.now()-live.rest.t0)/1000;if(left>0)sub+=` · dinlenme <span id="hl" class="num">${fmtT(left)}</span>`}}
  else if(live){btn=`<button class="go" data-a="resume"><span>${esc(P[live.d].name)} seansına dön</span>${I.arrow}</button>`;sub=`${esc(P[live.d].name)} seansı hâlâ açık.`}
  else if(isDone(w,d)){btn=`<button class="go" data-a="sum" data-v="${sid(w,d)}"><span>Özeti gör</span>${I.arrow}</button>`;sub=sg.all?'Bu haftanın üç günü de tamam.':''}
  else btn=`<button class="go" data-a="start"><span>Başla</span>${I.play}</button>`;
  const ask=!S.cfg?`<div class="card" style="background:rgba(0,0,0,.16);color:inherit"><p style="font-weight:600">Programın kaçıncı haftasındasın?</p><div class="r"><button class="ico" style="background:rgba(0,0,0,.18)" data-a="wk" data-v="-1" aria-label="Bir hafta geri">${I.minus}</button><b class="big num">${curWeek()}</b><button class="ico" style="background:rgba(0,0,0,.18)" data-a="wk" data-v="1" aria-label="Bir hafta ileri">${I.plus}</button><button class="tbtn" style="background:var(--on);color:var(--day);padding:0 18px" data-a="wkok">Kaydet</button></div></div>`:'';
  const order=pl.map(e=>{const pv=prev(e.id,w,d);const en=x&&x.ex&&x.ex[e.id];const has=en&&en.r&&en.r.length;
    const t=has?`bugün ${fmtSets(en)}`:en&&en.skip?'atlandı':pv?`son ${fmtSets(pv)}`:'';
    return `<li class="${has?'dn':''}">${has?`<i class="sck" aria-hidden="true"><svg viewBox="0 0 20 20"><path pathLength="1" d="M5.8 10.4l2.8 2.8L14.4 7.4"/></svg></i>`:''}<span class="nm">${esc(e.name)}${e.tag?` <span class="mut">· ${esc(e.tag)}</span>`:''}</span><span class="t num">${e.sets} × ${e.reps}</span><span class="ln2 num">${restTxt(e.rest)} dinlenme${t?' · '+t:''}</span></li>`}).join('');
  const wk=DAYS.map(k=>{const xx=ses(sid(w,k));const done=isDone(w,k);const lv=xx&&xx.st==='live';
    return `<button class="wd ${done?'fin':''} ${lv?'lv':''} ${k===d?'sel':''}" style="--dc:${DCOL[k]};--oc:${DON[k]}" data-a="pick" data-v="${k}" aria-pressed="${k===d}"><span class="dot">${done?I.check:''}</span><span class="lb">${P[k].name}</span><span class="sm">${done&&xx.t0&&xx.t1?fmtDur(xx.t1-xx.t0):done?'tamam':lv?'sürüyor':'sırada'}</span></button>`}).join('');
  return `<section class="hero band" data-day="${d}"><div class="in">
<div class="top"><span class="brand">Kütle Sanatı</span><button class="tbtn" data-a="weeksheet">Hafta ${w}</button></div>
${ask}
<div class="daytabs" role="tablist" data-thumb="day">${DAYS.map(k=>`<button class="${k===d?'on':''}" role="tab" aria-selected="${k===d}" data-a="pick" data-v="${k}">${P[k].name}${isDone(w,k)?`<span class="ok">${I.check}</span>`:''}</button>`).join('')}</div>
<h1 class="dayname">${P[d].name}</h1>
<p class="focus">${P[d].focus}</p>
<div class="stage"><div class="meter"><b class="num">${nd}<small>/${pl.length}</small></b><div class="mbar"><i style="width:${Math.round(nd/pl.length*100)}%"></i></div><span>hareket bu hafta</span></div>${plateSvg(states,'KÜTLE SANATI',`HAFTA ${w} · ${P[d].name.toLocaleUpperCase('tr')}`)}</div>
<div class="cta">${btn}${sub?`<p class="sub">${sub}</p>`:''}</div>
</div></section>
<section class="band"><div class="in"><h2 class="h">Hafta ${w}</h2><div class="weekrow">${wk}</div></div></section>
<section class="band"><div class="in"><div class="lede"><h2 class="h">${P[d].name} sırası</h2><span class="mut sm">${pl.length} hareket</span></div><ol class="list">${order}</ol></div></section>`;
}

function work(){
  const x=ses(V.sid);if(!x){V.v='home';return home()}
  const pl=plan(x.d,x.w);const order=(x.order||pl.map(e=>e.id)).filter(id=>pl.some(p=>p.id===id));x.order=order;
  const segs=order.map((id,i)=>{const en=x.ex&&x.ex[id];const c=en&&en.skip?'s':en&&en.done?'d':i===x.i?'c':'';const nm=(ALL.get(id)||{}).name||'';return `<button class="sg ${c}${i===x.i?' cur':''}" data-a="jump" data-v="${i}" aria-label="${esc(nm)}${i===x.i?' (şu an)':''}"${i===x.i?' aria-current="step"':''}></button>`}).join('');
  const head=`<div class="top"><button class="ico" style="background:rgba(0,0,0,.14)" data-a="menu" aria-label="${V.edit?'Düzenlemeyi bitir':'Menü'}">${V.edit?I.check:I.menu}</button><span class="clkw"><small>Hafta ${x.w} · ${P[x.d].name}${V.edit?' · düzenleme':''}</small><b id="clk" class="num">${x.t0?fmtClk((x.st==='live'?Date.now():(x.t1||Date.now()))-x.t0):'–:–'}</b></span><button class="tbtn num" data-a="list" aria-label="Hareket listesi">${order.filter(id=>exDone(x,id)).length}/${order.length}</button></div><div class="segs">${segs}</div>`;
  if(x.i<0||x.i>=order.length){
    return `<section class="wtop band" data-day="${x.d}"><div class="in">${head}<div class="alldone"><h2>Hepsi bitti</h2><p class="meta">${order.filter(id=>x.ex[id]&&x.ex[id].done).length} hareket yapıldı${order.some(id=>x.ex[id]&&x.ex[id].skip)?', atlananlar özette görünür':''}.</p></div></div></section>
<section class="band" data-day="${x.d}"><div class="in"><button class="primary" data-a="finish">Seansı kapat</button><div class="row3"><button data-a="undo">Geri al</button><button data-a="list">Hareketler</button><button data-a="home">Ana ekran</button></div></div></section>${restHtml(x)}`;
  }
  const e=pl.find(p=>p.id===order[x.i]);const en=ent(x,e.id);const pv=prev(e.id,x.w,x.d);
  const kgv=num(en.kg)!=null?en.kg:pv?topKg(pv,e.sets):null;
  const n=en.r.length;const rows=[];const extraOpen=V.extra===x.id+'|'+e.id;const curRow=n<e.sets||extraOpen;const total=Math.max(e.sets,curRow?n+1:n);
  const pvs=i=>pv&&pv.r[i]!=null?`${fk(setKg(pv,i))} kg × ${pv.r[i]}`:null;
  const pvLbl=pv?(pv.w===x.w-1?'Geçen hafta':pv.w===x.w?'Önceki':'Hafta '+pv.w):'';
  for(let i=0;i<total&&i<14;i++){
    const lab=i<e.sets?'Set '+(i+1):'Ekstra';const p=pvs(i);
    if(i<n){const k=setKg(en,i);const c=setCmp(k,en.r[i],pv,i);
      rows.push(`<div class="set ${V.fresh===x.id+'|'+e.id+'|'+i?'new':''}"><span class="n">${lab}</span><div class="sv"><span class="v num">${en.r[i]}<small>tekrar · ${fk(k)} kg</small></span><span class="pv num">${p?pvLbl+': '+p:'Önceki kayıt yok'}</span></div><span class="cmp ${c}" title="${CMPL[c]}" aria-label="${CMPL[c]}"></span><button class="x" data-a="delset" data-v="${i}" aria-label="${lab} sil">${I.x}</button></div>`)}
    else if(i===n){const key=x.id+'|'+e.id+'|'+i;if(V.repKey!==key){V.repKey=key;V.rep=pv&&pv.r[i]!=null?pv.r[i]:e.reps}
      rows.push(`<div class="set cur"><div class="chd"><span class="n">${i<e.sets?'Set '+(i+1):'Ekstra set'} · hedef ${e.reps}</span><span class="pvbox num">${p?pvLbl+': '+p:'Önceki kayıt yok'}</span></div><div class="rep"><button data-a="rep" data-v="-1" aria-label="Bir tekrar az">${I.minus}</button><label class="repv" id="repv"><input class="repin num" id="repin" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" enterkeyhint="done" value="${V.rep}" aria-label="Tekrar sayısı"><small>tekrar</small></label><button data-a="rep" data-v="1" aria-label="Bir tekrar fazla">${I.plus}</button></div></div>`)}
    else rows.push(`<div class="set fut"><span class="n">${lab}</span><div class="sv"><span class="v num">${pv&&pv.r[i]!=null?pv.r[i]:e.reps}<small>${pv&&pv.r[i]!=null?'tekrar yapmıştın':'hedef'}</small></span><span class="pv num">${p?pvLbl+': '+p:'hedef '+e.reps+' tekrar'}</span></div><span></span><span></span></div>`);
  }
  const planDone=n>=e.sets;
  let primary,row;
  if(!planDone||extraOpen)primary=`<button class="primary" id="pbtn" data-a="setdone">${V.edit?'Seti kaydet':'Seti bitir'}</button>`;
  else primary=`<button class="primary" id="pbtn" data-a="next">${order.filter(id=>!exDone(x,id)&&id!==e.id).length?'Sonraki hareket':'Hareketleri bitir'}</button>`;
  if(planDone&&!extraOpen)row=`<button data-a="undo">Geri al</button><button data-a="extra">+ Ekstra set</button><button data-a="list">Hareketler</button>`;
  else if(extraOpen)row=`<button data-a="undo">Geri al</button><button data-a="noextra">Vazgeç</button><button data-a="next">Hareketi bitir</button>`;
  else row=`<button data-a="undo">Geri al</button><button data-a="later">Sona al</button>${n>0?`<button data-a="enough">Yeter, geç</button>`:`<button data-a="skip">Atla</button>`}`;
  const pvk=pv?(pv.r[n]!=null?setKg(pv,n):topKg(pv,e.sets)):null;
  const kgNote=pv&&kgv!=null?`<p class="kgnote num">${pv.w===x.w-1?`Geçen hafta ${pv.r[n]!=null?(n<e.sets?'set '+(n+1):'bu ekstra set'):'en yüksek'}: ${fk(pvk)} kg`:`En son ${fk(pvk)} kg (hafta ${pv.w})`}${kgv!==pvk?` · bugün <span class="${kgv>pvk?'up':'dn'}">${kgv>pvk?'+':'−'}${fk(Math.abs(kgv-pvk))} kg</span>`:' · bugün aynı'}</p>`:'';
  const nxi=order.findIndex((id,j)=>j>x.i&&!exDone(x,id));const nxj=nxi>=0?nxi:order.findIndex((id,j)=>j!==x.i&&!exDone(x,id));const nxt=nxj>=0?pl.find(p=>p.id===order[nxj]):null;
  const lastTxt=pv?`<span>${pv.w===x.w-1?'Geçen hafta':pv.w===x.w?'Bu hafta':'Hafta '+pv.w}</span><b class="num">${fmtSets(pv)}</b>`:`<span>İlk kayıt</span><b>Geçmiş yok</b>`;
  return `<section class="wtop band" data-day="${x.d}"><div class="in">${head}
${e.tag?`<div class="tag">${esc(e.tag)}</div>`:''}<h1 class="exname">${esc(e.name)}</h1>
<p class="meta num">${e.sets} × ${e.reps} · ${restTxt(e.rest)} dinlenme</p>
<div class="last">${lastTxt}</div></div></section>
<section class="band" data-day="${x.d}"><div class="in">
<div class="lbl">Ağırlık</div>
<div class="kg"><button class="step" data-a="kg" data-v="-2.5" aria-label="2,5 kg azalt">−2,5</button><label class="kgbox" id="kgbox"><input class="kgin num" id="kgin" inputmode="decimal" autocomplete="off" enterkeyhint="done" value="${kgv==null?'':fk(kgv)}" placeholder="0" aria-label="Ağırlık (kg)"><span>kg</span></label><button class="step" data-a="kg" data-v="2.5" aria-label="2,5 kg artır">+2,5</button></div>
${kgNote}
<div class="sets">${rows.join('')}</div>
${primary}<div class="row3">${row}</div>${nxt?`<p class="nextup">Sıradaki: <b>${esc(nxt.name)}</b> · ${nxt.sets} × ${nxt.reps}</p>`:''}
${x.rest&&!V.edit?'<div class="spacer"></div>':''}
</div></section>${restHtml(x)}`;
}
let restSeen=0,readySeen=0;
function restHtml(x){if(!x.rest||V.edit||x.st!=='live')return '';return `<div class="rest" id="rest" data-day="${x.d}" role="timer" aria-label="Dinlenme"><div class="in"><div class="dial" id="dial">${dialSvg()}</div><div><b id="rt" class="num">0:00</b><span class="s" id="rs"></span></div><div class="bt"><button data-a="r30">+30 sn</button><button data-a="rclose">Dinlenmeyi bitir</button></div></div></div>`}

function summary(){
  const x=ses(V.sid);if(!x){V.v='home';return home()}
  const pl=plan(x.d,x.w);const order=(x.order||pl.map(e=>e.id));
  const rows=[];const bars=[];const prs=[];let sets=0,reps=0,vol=0,done=0,up=0;
  for(const id of order){const e=pl.find(p=>p.id===id);if(!e)continue;const en=x.ex&&x.ex[id];const pv=prev(id,x.w,x.d);
    if(!en||!en.r.length){rows.push(`<li><span class="dt"></span><span>${esc(e.name)}</span><span class="ch mut">${en&&en.skip?'Atlandı':'Yapılmadı'}</span></li>`);bars.push({t:'sk',name:e.name});continue}
    done++;sets+=en.r.length;reps+=en.r.reduce((a,b)=>a+b,0);en.r.forEach((r,i)=>{vol+=(num(setKg(en,i))||0)*r});
    const c=cmp(en,pv,e.sets);if(c==='up')up++;const pk=pv?Math.max(...pv.r.map((_,i)=>num(setKg(pv,i))||0)):null;const ck=maxKg(en);bars.push({t:pk==null?'new':ck>pk?'up':ck<pk?'dn':'eq',name:e.name});
    const rec=record(id,x.w,x.d);const mk=maxKg(en);if(rec!=null&&mk>rec)prs.push(`${esc(e.name)} ${fk(mk)} kg`);
    let ch='';if(c==='new')ch='İlk kayıt';else if(pv&&maxKg(en)!==maxKg(pv))ch=`${fk(maxKg(pv))} → ${fk(maxKg(en))} kg`;else if(pv)ch=`${pv.r.join('/')} → ${en.r.join('/')}`;
    rows.push(`<li class="${c==='up'?'up':c==='dn'?'dn':c==='eq'?'eq':''}"><span class="dt"></span><span>${esc(e.name)}</span><span class="ch">${ch}</span><span class="sub num">${fmtSets(en)}${en.r.length>e.sets?' (ekstra dahil)':''}</span></li>`)}
  const dur=x.t0&&x.t1?fmtDur(x.t1-x.t0):null;
  return `<section class="sum band" data-day="${x.d}"><div class="in">
<div class="top"><button class="ico" style="background:rgba(0,0,0,.14)" data-a="home" aria-label="Ana ekran">${I.back}</button><span class="num" style="font-weight:700">Hafta ${x.w}</span></div>
<h1>${P[x.d].name}<br><span class="mk">tamam<svg viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 15c38-7 82-10 126-8 22 1 44 3 66 6"/></svg></span></h1>
<div class="dur">${dur?`<b class="num">${dur}</b><span>dinlenmeler dahil</span>`:`<span>Süre kaydı yok</span>`}</div>
${prs.length?`<div class="prs">${prs.map(t=>`<span>${I.star}Yeni rekor · ${t}</span>`).join('')}</div>`:''}
</div>${barbellSvg(bars)}</section>
<section class="band"><div class="in">
<div class="figs"><div><b class="num" data-cu="${done}" data-suf="/${order.length}">${done}/${order.length}</b><span>hareket</span></div><div><b class="num" data-cu="${sets}">${sets}</b><span>set</span></div><div><b class="num" data-cu="${reps}">${reps}</b><span>tekrar</span></div><div><b class="num" data-cu="${up}">${up}</b><span>gelişen</span></div></div>
<p style="margin-top:14px"><b class="num" data-cu="${Math.round(vol)}" data-suf=" kg">${Math.round(vol).toLocaleString('tr-TR')} kg</b> <span class="mut">toplam kaldırılan</span></p>
<div class="legend"><span><i style="background:var(--grn)"></i>gelişti</span><span><i style="background:var(--amb)"></i>aynı</span><span><i style="background:var(--bad)"></i>geriledi</span></div>
<ul class="res">${rows.join('')}</ul>
<div class="btns two"><button class="soft" data-a="edit">Düzenle</button><button class="soft" data-a="reopen">Seansı tekrar aç</button></div>
<div class="btns"><button class="dk" data-a="home">Ana ekrana dön</button></div>
</div></section>`;
}

const DOFF={sali:1,persembe:3,pazar:6};
const AYL=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const AYK=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
function wStart(w){const a=S.cfg?pd(S.cfg.am):new Date(2026,11,14);const aw=S.cfg?S.cfg.aw:1;const d=new Date(a);d.setDate(d.getDate()+(w-aw)*7);return d}
function sDate(x){if(x.t0)return new Date(x.t0);const d=wStart(x.w);d.setDate(d.getDate()+DOFF[x.d]);return d}
const mk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
function mlab(k,short){const a=k.split('-').map(Number);return short?AYK[a[1]-1]:AYL[a[1]-1]+' '+a[0]}
function doneList(d){return Object.values(S.s).filter(x=>x&&!x.del&&x.d===d&&hasSets(x))}
function vol(x){let v=0;for(const e of Object.values(x.ex||{})){if(!e||!Array.isArray(e.r))continue;e.r.forEach((r,i)=>{v+=(num(setKg(e,i))||0)*r})}return v}
function nsets(x){return Object.values(x.ex||{}).reduce((s,e)=>s+(e&&Array.isArray(e.r)?e.r.length:0),0)}
function maxWeek(){let m=Math.max(12,curWeek());for(const x of Object.values(S.s))if(x&&!x.del&&x.w>m)m=x.w;return m}
function months(){let first=null;for(const x of Object.values(S.s)){if(!x||x.del||!hasSets(x))continue;const k=mk(sDate(x));if(!first||k<first)first=k}
  const now=mk(new Date());if(!first||first>now)first=now;const out=[];let a=first.split('-').map(Number);
  for(let g=0;g<60;g++){const k=a[0]+'-'+String(a[1]).padStart(2,'0');out.push(k);if(k>=now)break;a[1]++;if(a[1]>12){a[1]=1;a[0]++}}return out}
function periods(m){return m==='w'?Array.from({length:maxWeek()},(_,i)=>i+1):months()}
function inPer(x,m,p){return m==='w'?x.w===p:mk(sDate(x))===p}
function perSub(p){const a=wStart(p),b=new Date(a);b.setDate(b.getDate()+6);
  return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.getDate()} ${AYL[a.getMonth()]}`:`${a.getDate()} ${AYK[a.getMonth()]} – ${b.getDate()} ${AYK[b.getMonth()]}`}
function progDay(){if(V.pd)return V.pd;const d=V.day||suggest().d;if(doneList(d).length)return d;const l=Object.values(S.s).filter(x=>x&&!x.del&&hasSets(x)).sort((a,b)=>(b.u||0)-(a.u||0))[0];return l?l.d:d}
function pval(d,m,k,id){
  const L=doneList(d).filter(x=>inPer(x,m,k)).sort((a,b)=>sDate(a)-sDate(b));if(!L.length)return null;
  if(id==='all'){const v=L.reduce((a,x)=>a+vol(x),0);return {kg:null,reps:L.reduce((a,x)=>a+Object.values(x.ex||{}).reduce((s,e)=>s+(e&&Array.isArray(e.r)?e.r.reduce((q,c)=>q+c,0):0),0),0),vol:v,n:L.length,sets:L.reduce((a,x)=>a+nsets(x),0),ses:L}}
  const rows=L.map(x=>({x,e:x.ex&&x.ex[id]})).filter(o=>o.e&&Array.isArray(o.e.r)&&o.e.r.length&&num(o.e.kg)!=null);if(!rows.length)return null;
  const kg=Math.max(...rows.map(o=>maxKg(o.e)));
  const reps=Math.round(rows.reduce((a,o)=>a+o.e.r.reduce((s,c)=>s+c,0),0)/rows.length);
  const v=rows.reduce((a,o)=>a+o.e.r.reduce((s,c,i)=>s+c*(num(setKg(o.e,i))||0),0),0);
  const last=rows[rows.length-1];
  return {kg,reps,vol:v,n:rows.length,sets:rows.reduce((a,o)=>a+o.e.r.length,0),r:last.e.r.slice(),ks:last.e.r.map((_,i)=>setKg(last.e,i)),ses:rows.map(o=>o.x)}
}
const MET={kg:['Kilo','kg'],rep:['Tekrar','tekrar'],vol:['Hacim','kg']};
function metv(o,met){return !o?null:met==='kg'?o.kg:met==='rep'?o.reps:o.vol}
function fmtv(v,met){return met==='vol'?Math.round(v).toLocaleString('tr-TR'):fk(v)}
function gdata(){const d=progDay(),m=V.pm,ps=periods(m),id=V.ex,met=id==='all'?'vol':V.met;
  const pts=[];ps.forEach((k,i)=>{const o=pval(d,m,k,id);if(o)pts.push({i,k,o,v:metv(o,met)})});
  if(!pts.some(q=>q.k===V.sel))V.sel=pts.length?pts[pts.length-1].k:null;
  return {d,m,ps,id,met,pts}}
function lastKg(d,id){const L=doneList(d).map(x=>({x,e:x.ex&&x.ex[id]})).filter(o=>o.e&&Array.isArray(o.e.r)&&o.e.r.length&&num(o.e.kg)!=null).sort((a,b)=>sDate(b.x)-sDate(a.x));return L.length?{kg:maxKg(L[0].e),n:L.length}:null}
function prog(){
  const d=progDay(),m=V.pm;const ids=[...ALL.values()].filter(e=>e.d===d).map(e=>e.id);
  if(V.ex!=='all'&&!ids.includes(V.ex))V.ex=ids[0];
  const w=curWeek(),maxW=maxWeek();const weeks=Array.from({length:maxW},(_,i)=>i+1);
  const att=`<div class="att" style="grid-template-columns:auto repeat(${maxW},30px)"><span class="lb"></span>${weeks.map(k=>`<span class="wk num ${k===w?'now':''}">${k}</span>`).join('')}${DAYS.map(dd=>`<span class="lb">${P[dd].name}</span>${weeks.map(k=>{const x=ses(sid(k,dd));const on=isDone(k,dd);const lv=x&&x.st==='live';return `<button class="c ${on?'on':lv?'lv':''}" style="--dc:${DCOL[dd]}" data-a="cell" data-v="${k}|${dd}" aria-label="Hafta ${k} ${P[dd].name}${on?', tamam':''}"></button>`}).join('')}`).join('')}</div>`;
  const opts=[['all','Tüm gün',`${ids.length} hareketin toplam hacmi`]].concat(ids.map(id=>{const lk=lastKg(d,id);return [id,exLabel(id),lk?`son ${fk(lk.kg)} kg · ${lk.n} seans`:'henüz kayıt yok']}));
  const curLbl=V.ex==='all'?'Tüm gün':exLabel(V.ex);
  const chips=`<div class="pick" id="expick"><button class="pickbtn" data-a="exopen" aria-expanded="false" aria-controls="exlist"><span class="pk"><small>Hareket</small><b id="exlbl">${esc(curLbl)}</b></span><span class="pcv">${I.chev}</span></button>
<div class="pickb" id="exlist" role="listbox" aria-label="Hareket seç"><div class="pki">${opts.map(([id,nm,sub],i)=>`<button class="pko" role="option" style="--i:${i}" aria-selected="${V.ex===id}" data-a="ex" data-v="${id}"><span class="pkn">${esc(nm)}<small>${sub}</small></span><span class="pkc">${I.check}</span></button>`).join('')}</div></div></div>`;
  const all=V.ex==='all';const nDone=DAYS.reduce((a,dd)=>a+weeks.filter(k=>isDone(k,dd)).length,0);
  return `<section class="band ptop" data-day="${d}"><div class="in"><h1>Gelişim</h1>
<div class="dtabs">${DAYS.map(k=>`<button class="${k===d?'on':''}" style="--dc:${DCOL[k]};--oc:${DON[k]}" data-a="pdy" data-v="${k}" aria-pressed="${k===d}">${P[k].name}</button>`).join('')}</div>
<div class="ctl"><div class="seg" data-thumb="pm"><button class="${m==='w'?'on':''}" data-a="pm" data-v="w" aria-pressed="${m==='w'}">Haftalık</button><button class="${m==='m'?'on':''}" data-a="pm" data-v="m" aria-pressed="${m==='m'}">Aylık</button></div>
<div class="seg s3" data-thumb="met">${['kg','rep','vol'].map(k=>`<button class="${(all?'vol':V.met)===k?'on':''}" data-a="met" data-v="${k}" ${all?'disabled':''} aria-pressed="${(all?'vol':V.met)===k}">${MET[k][0]}</button>`).join('')}</div></div>
${chips}
<div class="ccard"><svg class="gchart anim" id="gchart" role="img" aria-label="Gelişim grafiği"></svg></div>
<div class="rd" id="rd"></div>
<div id="pst"></div></div></section>
<section class="band"><div class="in"><div class="lede"><h2 class="h">Devamlılık</h2><span class="mut sm num">${nDone} seans</span></div><p class="mut sm" style="margin-bottom:8px">Boş bir daireye dokunarak geçmiş bir seansı elle girebilirsin.</p><div class="scroll">${att}</div></div></section>`;
}
function exOpen(o){const pk=$('#expick');if(!pk)return;const b=pk.querySelector('.pickbtn');b.setAttribute('aria-expanded',o);pk.classList.toggle('open',o);
  if(o){M()&&M().grow(pk.querySelectorAll('.pko'));const sel=pk.querySelector('[aria-selected=true]');if(sel)setTimeout(()=>sel.focus({preventScroll:true}),60)}}
let GX=null;
function drawG(anim){
  const svg=$('#gchart');if(!svg)return;const g0=gdata();const {d,m,ps,id,met,pts}=g0;
  const W=svg.clientWidth||340,H=300,L=46,R=14,T=54,B=30;const n=ps.length;
  const X=i=>L+(n<=1?(W-L-R)/2:i*(W-L-R)/(n-1));
  svg.classList.toggle('anim',!!anim);
  const col=DCOL[d];const lc=d==='pazar'?'var(--ink)':col;let g='';
  if(!pts.length){svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=`<text x="${W/2}" y="${H/2-8}" text-anchor="middle" style="font-size:16px;font-weight:700;fill:var(--ink)">Henüz kayıt yok</text><text x="${W/2}" y="${H/2+16}" text-anchor="middle">İlk seansı bitirince çizgi burada başlar</text>`;GX=null;$('#rd').innerHTML='';$('#pst').innerHTML='';return}
  const vs=pts.map(q=>q.v);let lo=Math.min(...vs),hi=Math.max(...vs);
  if(id==='all'||met==='vol'){lo=0;hi=hi*1.12||1}else{const pad=Math.max(met==='kg'?2.5:1,(hi-lo)*.25);lo=Math.max(0,lo-pad);hi=hi+pad}
  const Y=v=>T+(H-T-B)*(1-(v-lo)/((hi-lo)||1));
  for(let j=0;j<=3;j++){const v=lo+(hi-lo)*j/3;const y=Y(v);g+=`<line x1="${L}" x2="${W-R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--line)" stroke-width="1" ${j?'stroke-dasharray="3 5"':''}/><text x="${L-6}" y="${(y+4).toFixed(1)}" text-anchor="end">${met==='vol'?(v>=1000?fk(Math.round(v/100)/10)+'b':Math.round(v)):fk(Math.round(v*10)/10)}</text>`}
  const step=Math.max(1,Math.ceil(n/(W/30)));const si=ps.indexOf(V.sel);
  ps.forEach((k,i)=>{if(i%step&&i!==si)return;g+=`<text x="${X(i).toFixed(1)}" y="${H-8}" text-anchor="middle" ${i===si?'style="fill:var(--ink);font-weight:800"':''}>${m==='w'?k:mlab(k,true)}</text>`});
  if(si>=0)g+=`<line x1="${X(si).toFixed(1)}" x2="${X(si).toFixed(1)}" y1="${T-6}" y2="${H-B}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  if(met==='vol'){const bw=Math.max(6,Math.min(34,(W-L-R)/Math.max(n,1)*.6));
    pts.forEach((q,j)=>{const x=X(q.i)-bw/2,y=Y(q.v);g+=`<rect class="bar" style="fill:${col};opacity:${q.k===V.sel?1:.45};animation-delay:${j*30}ms" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(3,H-B-y).toFixed(1)}" rx="5"/>`})}
  else{const line=pts.map(q=>`${X(q.i).toFixed(1)},${Y(q.v).toFixed(1)}`).join(' ');let len=0;for(let j=1;j<pts.length;j++)len+=Math.hypot(X(pts[j].i)-X(pts[j-1].i),Y(pts[j].v)-Y(pts[j-1].v));
    if(pts.length>1)g+=`<polygon class="area" style="fill:${col}" points="${X(pts[0].i).toFixed(1)},${H-B} ${line} ${X(pts[pts.length-1].i).toFixed(1)},${H-B}"/>`;
    g+=`<polyline class="ln" points="${line}" style="stroke:${lc};--len:${Math.ceil(len)+2}"/>`;
    if(pts.length>1){const bq=pts.reduce((a,c)=>c.v>a.v?c:a,pts[0]);g+=`<circle class="best" cx="${X(bq.i).toFixed(1)}" cy="${Y(bq.v).toFixed(1)}" r="15" style="stroke:${lc}"/>`}
    pts.forEach(q=>{const sel=q.k===V.sel;g+=`<circle cx="${X(q.i).toFixed(1)}" cy="${Y(q.v).toFixed(1)}" r="${sel?10:6}" style="fill:${sel?col:'var(--bg)'};stroke:${lc}" stroke-width="${sel?4:3}"/>`})}
  const sp=pts.find(q=>q.k===V.sel);
  if(sp){const t=`${fmtv(sp.v,met)} ${MET[met][1]}`;const bwid=Math.max(64,t.length*8.6+18);let bx=X(sp.i)-bwid/2;bx=Math.max(4,Math.min(W-R-bwid,bx));
    g+=`<rect x="${bx.toFixed(1)}" y="6" width="${bwid.toFixed(1)}" height="32" rx="16" style="fill:var(--ink)"/><text class="bub" x="${(bx+bwid/2).toFixed(1)}" y="28" text-anchor="middle" style="fill:var(--bg)">${t}</text>`}
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=g;
  GX={W,X,pts};readout(g0);
}
function readout(g0){
  const {d,m,id,met,pts}=g0;const j=pts.findIndex(q=>q.k===V.sel);if(j<0)return;const q=pts[j],pq=j>0?pts[j-1]:null,o=q.o;
  const per=m==='w'?`Hafta ${q.k} · ${perSub(q.k)}`:mlab(q.k);
  let dl='';if(pq){const df=q.v-pq.v;const c=df>0?'up':df<0?'dn':'eq';dl=`<span class="dl ${c}">${df>0?'+':df<0?'−':''}${df?fmtv(Math.abs(df),met)+' '+MET[met][1]:'değişmedi'} <span class="mut" style="font-weight:500">${m==='w'?(pq.k===q.k-1?'geçen haftaya göre':'hafta '+pq.k+'’e göre'):mlab(pq.k)+' ile kıyasla'}</span></span>`}
  const name=id==='all'?`${P[d].name} · tüm gün`:exLabel(id);
  let det='';
  if(id==='all')det=`${o.n} seans · ${o.sets} set · ${o.reps} tekrar`;
  else det=m==='w'?`Setler: ${o.r.map((r,i)=>`${fk(o.ks[i])}×${r}`).join(' · ')}`:`${o.n} seans · en iyi ${fk(o.kg)} kg · seans başına ${o.reps} tekrar`;
  const open=m==='w'&&o.ses&&o.ses[0]?`<div class="btns"><button class="soft" data-a="sum" data-v="${o.ses[0].id}">Bu seansın özeti</button></div>`:'';
  $('#rd').innerHTML=`<span class="rh">${esc(name)} · ${per}</span><div class="rv"><b class="num">${fmtv(q.v,met)}</b><span class="mut" style="font-weight:600">${MET[met][1]}${met==='rep'&&m==='m'?' / seans':''}</span>${dl}</div><span class="rs num">${det}</span>${open}`;
  const f=pts[0],l=pts[pts.length-1],b=pts.reduce((a,c)=>c.v>a.v?c:a,pts[0]);const nm=c=>m==='w'?'hafta '+c.k:mlab(c.k,true);
  $('#pst').innerHTML=pts.length>1?`<p class="trail num"><span>${fmtv(f.v,met)}</span><small>${nm(f)}</small><i aria-hidden="true">→</i><span>${fmtv(l.v,met)}</span><small>${nm(l)}</small><em>en iyi ${fmtv(b.v,met)} · ${nm(b)}</em></p>`:'';
}
function pickAt(ev){const svg=$('#gchart');if(!svg||!GX)return;const r=svg.getBoundingClientRect();if(!r.width)return;const x=(ev.clientX-r.left)*GX.W/r.width;
  let best=null,bd=1e9;for(const q of GX.pts){const dd=Math.abs(GX.X(q.i)-x);if(dd<bd){bd=dd;best=q}}
  if(best&&best.k!==V.sel){V.sel=best.k;drawG(false);buzz(8)}}
let scrub=false;
document.addEventListener('pointerdown',ev=>{if(ev.target.closest&&ev.target.closest('#gchart')){scrub=true;pickAt(ev)}});
document.addEventListener('pointermove',ev=>{if(scrub)pickAt(ev)});
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>{scrub=false}));

function settings(){
  const w=V.wkDraft??curWeek();const mp=M()?M().pref():'sistem';const lb=ago(Number(localStorage.getItem(KB))||0);
  const nSes=Object.values(S.s).filter(x=>x&&!x.del&&hasSets(x)).length;const hasCloud=!!(window.claude&&window.claude.use);
  return `<section class="band ptop"><div class="in"><h1>Ayarlar</h1>
<div class="card"><h3>Hafta</h3><p>Programın kaçıncı haftasındasın? Her pazartesi kendiliğinden bir artar.</p>
<div class="r"><button class="step ico" style="height:52px;width:52px" data-a="wk" data-v="-1" aria-label="Bir hafta geri">${I.minus}</button><span class="big num">${w}</span><button class="step ico" style="height:52px;width:52px" data-a="wk" data-v="1" aria-label="Bir hafta ileri">${I.plus}</button><button class="dk" data-a="wkok">Kaydet</button></div></div>
<div class="card"><h3>Hareket</h3><p>Geçiş ve sayı animasyonları. “Sistem”, cihazdaki Hareketi Azalt ayarını izler.</p>
<div class="seg s3" style="margin-top:12px" data-thumb="motion">${[['sistem','Sistem'],['acik','Açık'],['kapali','Kapalı']].map(([k,t])=>`<button class="${mp===k?'on':''}" data-a="motion" data-v="${k}" aria-pressed="${mp===k}">${t}</button>`).join('')}</div></div>
<div class="card"><h3>Yedek</h3><p>${nSes} seans kayıtlı. ${hasCloud?'Kayıtlar hesabınla da eşleşir.':'Kayıtlar yalnızca bu tarayıcıda durur; ara sıra yedek al.'} ${lb?`Son yedek: ${lb}.`:'Henüz yedek alınmadı.'}</p>
<p style="margin-top:6px">${cloudHtml()}</p>
<div class="r"><button class="dk" data-a="download">Dosya olarak indir</button><button class="soft" data-a="copy">Metni kopyala</button></div>
<div class="r"><label class="btn soft" style="display:inline-flex;align-items:center">Dosyadan yükle<input type="file" id="impfile" accept="application/json,.json,.txt" hidden></label></div>
<textarea id="imp" placeholder="ya da yedek metnini buraya yapıştır" aria-label="Yedek metni"></textarea>
<div class="r"><button class="soft" data-a="import">Metinden yükle</button></div>
<p class="mut sm" style="margin-top:8px">Yüklerken daha yeni olan kayıt kazanır, hiçbir şey silinmez.</p></div>
<div class="card"><h3>Program</h3><p>Salı, Perşembe, Pazar. Göğüs ve sırtta 3–5 dk, omuz, bacak ve kolda 1–2 dk dinlenme. Pazar kol hareketi haftaya göre döner: Pushdown, Incline Curl, Hammer Curl, Overhead Extension.</p></div>
</div></section>`;
}

/* ---------- sheets & toast ---------- */
function sheet(html){
  const L=$('#layer');const old=L.querySelector('.sheet');
  if(!html){if(old&&!old.dataset.closing){old.dataset.closing='1';M()?M().sheetOut(old,()=>old.remove()):old.remove()}return}
  if(old)old.remove();
  L.innerHTML=`<div class="sheet" data-a="shclose"><div class="p" role="dialog" aria-modal="true" data-day="${(ses(V.sid)||{}).d||''}"><div>${html}</div></div></div>`;
  const sh=L.querySelector('.sheet');M()&&M().sheetIn(sh);
  const f=sh.querySelector('button:not([data-a=shclose]),button');if(f)f.focus({preventScroll:true});
}
function confirmBox(t,p,ok,a,danger){sheet(`<h3>${t}</h3><p style="margin-bottom:12px">${p}</p><div class="btns two"><button class="soft" data-a="shclose">Vazgeç</button><button class="dk" style="${danger?'background:var(--bad);color:#fff':''}" data-a="${a}">${ok}</button></div>`)}
let tt=null;
function toast(m,un){
  const host=$('#toasts');const rs=$('#rest');const top=V.v==='work';host.classList.toggle('top',top);host.style.bottom=!top&&rs?`${rs.offsetHeight+12}px`:'';
  host.innerHTML=`<div class="toast ${un?'':'solo'}"><span>${esc(m)}</span>${un?'<button data-a="undo">Geri al</button>':''}</div>`;
  clearTimeout(tt);tt=setTimeout(()=>{host.innerHTML=''},un?5000:2600);
}
document.addEventListener('pointerdown',ev=>{const pk=$('#expick');if(pk&&pk.classList.contains('open')&&!pk.contains(ev.target))exOpen(false)});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('#expick.open')){exOpen(false);$('#expick .pickbtn').focus()}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('#layer .sheet'))sheet('')});

/* ---------- render & tick ---------- */
let ro=null,lastKey='',lastEx='';
function render(soft){
  const app=$('#app');
  const v=V.v==='work'?work():V.v==='sum'?summary():V.v==='prog'?prog():V.v==='set'?settings():home();
  const xk=ses(V.sid);
  const key=V.v+'|'+(V.v==='work'||V.v==='sum'?V.sid:V.v==='home'?(V.day||''):'');
  const exKey=V.v==='work'&&xk?xk.i+'|'+(xk.order||[])[xk.i]:'';
  const isNew=key!==lastKey,exNew=!isNew&&exKey!==lastEx;lastKey=key;lastEx=exKey;
  if(isNew&&!soft){clearTimeout(tt);$('#toasts').innerHTML=''}
  app.innerHTML=v;
  if(V.v==='home'){requestAnimationFrame(fitPlateRing);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitPlateRing)}
  const tabbed=['home','prog','set'].includes(V.v);
  document.body.classList.toggle('hasTabs',tabbed);
  const tabs=$('#tabs');tabs.hidden=!tabbed;
  tabs.querySelectorAll('button').forEach(b=>{if(b.dataset.v===V.v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  const x=ses(V.sid);const dd=(V.v==='work'||V.v==='sum')&&x?x.d:V.v==='prog'?progDay():(V.day||suggest().d);
  document.documentElement.dataset.day=dd;
  const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=V.v==='prog'||V.v==='set'?getComputedStyle(document.body).backgroundColor:DHEX[dd];
  if(ro){ro.disconnect();ro=null}
  if(V.v==='prog'){const nw=app.querySelector('.att .wk.now');if(nw){const sc=nw.closest('.scroll');sc.scrollLeft=Math.max(0,nw.offsetLeft-sc.clientWidth/2)}drawG(isNew&&(!M()||M().on()));let first=true;ro=new ResizeObserver(()=>{if(first){first=false;return}drawG(false)});ro.observe($('.ccard'))}
  const ti=['home','prog','set'].indexOf(V.v);if(ti>=0){const pt=tabs.style.getPropertyValue('--ti');tabs.style.setProperty('--ti',ti);if(pt!==''&&Number(pt)!==ti&&M())M().pop(tabs.querySelectorAll('button')[ti])}
  M()&&M().thumbs(app);
  if(M()&&!soft){if(isNew){M().enter(app,V.v);M().counts(app)}else if(exNew)M().swap(app)}
  if(V.fresh){const el=app.querySelector('.set.new');if(el&&M())M().fresh(el);V.fresh=null}
  const r=$('#rest');if(r&&x&&x.rest&&restSeen!==x.rest.t0){restSeen=x.rest.t0;M()&&M().restIn(r)}
  wakeSync();tick();
}
function tick(){
  const x=V.v==='work'?ses(V.sid):liveSes();
  const ck=$('#clk');if(ck&&x&&x.t0&&x.st==='live')ck.textContent=fmtClk(Date.now()-x.t0);
  const hc=$('#hclk');const lv0=liveSes();if(hc&&lv0&&lv0.t0)hc.textContent=fmtClk(Date.now()-lv0.t0);
  const hl=$('#hl');if(hl&&lv0&&lv0.rest)hl.textContent=fmtT(lv0.rest.min-(Date.now()-lv0.rest.t0)/1000);
  const el=$('#rest');if(!el||!x||!x.rest)return;
  const s=(Date.now()-x.rest.t0)/1000,mn=x.rest.min,mx=x.rest.max;
  let big,sm;
  if(s<mn){big=fmtT(mn-s);sm=`En az ${fmtT(mn)} · en çok ${fmtT(mx)}`}
  else if(s<mx){big='Hazır';sm=`Sete geç · ${fmtT(mx-s)} daha bekleyebilirsin`}
  else{big='Hazır';sm=`Süre ${fmtT(s-mx)} aştı`}
  el.classList.toggle('ready',s>=mn);el.classList.toggle('over',s>=mx);
  if(s>=mn&&readySeen!==x.rest.t0){readySeen=x.rest.t0;if(s<mn+3){buzz([180,90,180]);M()&&M().ready(el,$('#pbtn'))}}
  $('#rt').textContent=big;$('#rs').textContent=sm;
  const ring=el.querySelector('.ring'),mark=el.querySelector('.mark');
  if(ring){const f=Math.min(1,Math.max(0,s/mx));ring.setAttribute('stroke-dashoffset',(RC*(1-f)).toFixed(1))}
  if(mark){const t=(mn/mx*360-90)*Math.PI/180;mark.setAttribute('x1',(28*Math.cos(t)).toFixed(1));mark.setAttribute('y1',(28*Math.sin(t)).toFixed(1));mark.setAttribute('x2',(44*Math.cos(t)).toFixed(1));mark.setAttribute('y2',(44*Math.sin(t)).toFixed(1))}
}
setInterval(tick,500);

/* ---------- actions ---------- */
function go(v){V.v=v;V.wkDraft=null;sheet('');render();scrollTo(0,0)}
function openSes(id){V.sid=id;V.repKey='';V.extra=null;U=[]}
function startDay(){
  const w=curWeek();const d=V.day||suggest().d;const id=sid(w,d);const ex=ses(id);
  if(liveSes()){openSes(liveSes().id);V.edit=false;V.v='work';render();return}
  if(ex&&hasSets(ex)){openSes(id);V.v=ex.st==='done'?'sum':'work';render();return}
  const pl=plan(d,w);const x={id,w,d,st:'live',t0:Date.now(),t1:null,i:0,order:pl.map(e=>e.id),ex:{},rest:null,u:0};
  if(!S.cfg){S.cfg={aw:w,am:ymd(mon(new Date())),u:Date.now()};keep();queue('cfg')}
  openSes(id);V.edit=false;save(x);V.v='work';render();scrollTo(0,0);
}
function nextIdx(x){const o=x.order;const pend=o.map((id,i)=>[id,i]).filter(([id])=>!exDone(x,id));if(!pend.length)return -1;const a=pend.find(([,i])=>i>x.i);return (a||pend[0])[1]}
function readKg(){const el=$('#kgin');if(!el)return null;const v=parseFloat(String(el.value).replace(',','.'));return isFinite(v)&&v>=0&&v<2000?Math.round(v*100)/100:null}
function backupText(){return JSON.stringify({app:'kutle-sanati',v:1,at:new Date().toISOString(),cfg:S.cfg,s:S.s})}
function markBackup(){try{localStorage.setItem(KB,String(Date.now()))}catch(e){}}
function importText(txt){
  let j;try{j=JSON.parse(txt)}catch(e){toast('Bu metin okunamadı');return}
  if(!j||typeof j!=='object'||!j.s||typeof j.s!=='object'){toast('Bu bir Kütle Sanatı yedeği değil');return}
  let n=0;for(const [id,r] of Object.entries(j.s)){if(!validDoc(id,r))continue;const l=S.s[id];if(!l||(r.u||0)>(l.u||0)){S.s[id]=JSON.parse(JSON.stringify(r));queue(id);n++}}
  if(j.cfg&&typeof j.cfg.aw==='number'&&typeof j.cfg.am==='string'&&(!S.cfg||(j.cfg.u||0)>(S.cfg.u||0))){S.cfg={aw:j.cfg.aw,am:j.cfg.am,u:j.cfg.u||Date.now()};queue('cfg')}
  keep();render(true);toast(n?`${n} seans yüklendi`:'Yeni kayıt yoktu, her şey güncel');
}
document.addEventListener('change',ev=>{
  if(ev.target.id==='kgin'){const x=ses(V.sid);if(!x)return;const id=x.order[x.i];const v=readKg();if(v==null)return;const en=ent(x,id);if(en.kg!==v){en.kg=v;save(x)}}
  if(ev.target.id==='repin')ev.target.value=V.rep;
  if(ev.target.id==='impfile'){const f=ev.target.files&&ev.target.files[0];if(!f)return;f.text().then(importText).catch(()=>toast('Dosya okunamadı'));ev.target.value=''}
});
document.addEventListener('pointerdown',ev=>{const pk=$('#expick');if(pk&&pk.classList.contains('open')&&!pk.contains(ev.target))exOpen(false)});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('#expick.open')){exOpen(false);$('#expick .pickbtn').focus()}});
document.addEventListener('keydown',ev=>{if((ev.target.id==='kgin'||ev.target.id==='repin')&&ev.key==='Enter')ev.target.blur()});
/* klavye açıkken: alan, tekrar ve Seti bitir klavyenin üstünde görünür kalsın; alttaki sabit çubuklar gizlensin */
const isNumIn=el=>el&&(el.id==='kgin'||el.id==='repin');
let kbT=null;
function kbFit(){const a=document.activeElement;if(!isNumIn(a))return;const row=$('.kg');if(!row)return;
  const vv=window.visualViewport;const top=row.getBoundingClientRect().top;const want=12;
  const btn=$('#pbtn');const vh=vv?vv.height:innerHeight;
  // ağırlık satırını üste al; Seti bitir zaten sığıyorsa kıpırdatma
  if(btn){const b=btn.getBoundingClientRect();const vtop=vv?vv.offsetTop:0;if(top>=vtop+4&&b.bottom<=vtop+vh-8)return}
  scrollBy({top:top-(vv?vv.offsetTop:0)-want,behavior:'auto'})}
document.addEventListener('focusin',ev=>{if(!isNumIn(ev.target))return;clearTimeout(kbT);document.body.classList.add('kbd');
  const el=ev.target;setTimeout(()=>{try{el.setSelectionRange(0,el.value.length)}catch(e){}},0);
  setTimeout(kbFit,60);setTimeout(kbFit,350)});
document.addEventListener('focusout',ev=>{if(!isNumIn(ev.target))return;kbT=setTimeout(()=>{if(!isNumIn(document.activeElement))document.body.classList.remove('kbd')},120)});
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{if(isNumIn(document.activeElement))kbFit()});
document.addEventListener('input',ev=>{if(ev.target.id!=='repin')return;const t=ev.target.value.replace(/[^0-9]/g,'').slice(0,3);if(t!==ev.target.value)ev.target.value=t;if(t!=='')V.rep=Math.min(100,Number(t))});
document.addEventListener('pointerdown',ev=>{const h=$('#toasts');if(h&&h.firstChild&&!h.contains(ev.target)){clearTimeout(tt);h.innerHTML=''}});
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a,v=b.dataset.v;
  if(a==='shclose'){if(b.classList.contains('sheet')&&ev.target!==b)return;sheet('');return}
  const x=ses(V.sid);
  switch(a){
  case 'go':go(v);break;
  case 'home':V.edit=false;go('home');break;
  case 'pick':if(V.day!==v){V.day=v;render();scrollTo({top:0,behavior:M()&&M().on()?'smooth':'auto'})}break;
  case 'weeksheet':{const w=curWeek();sheet(`<h3>Hafta ${w}</h3><p class="mut" style="margin-bottom:6px">${perSub(w)}</p>${DAYS.map(k=>{const xx=ses(sid(w,k));const done=isDone(w,k);return `<button class="opt" data-a="${done?'sum':'pickc'}" data-v="${done?sid(w,k):k}">${P[k].name}<small>${done?'tamam · özeti aç':xx&&xx.st==='live'?'sürüyor':'sırada'}</small><span class="st" style="color:${DCOL[k]}">${done?I.check:''}</span></button>`}).join('')}<div class="btns"><button class="soft" data-a="go" data-v="set">Haftayı değiştir</button></div>`);break}
  case 'pickc':V.day=v;sheet('');render();break;
  case 'wk':{const base=V.wkDraft??curWeek();V.wkDraft=Math.max(1,Math.min(52,base+Number(v)));render(true);break}
  case 'wkok':{const n=V.wkDraft??curWeek();S.cfg={aw:n,am:ymd(mon(new Date())),u:Date.now()};V.wkDraft=null;keep();queue('cfg');render(true);toast(`Hafta ${n} kaydedildi`);break}
  case 'start':audioOn();startDay();break;
  case 'resume':{const l=liveSes();if(l){openSes(l.id);V.edit=false;V.v='work';render();scrollTo(0,0)}break}
  case 'sum':openSes(v);sheet('');V.v='sum';render();scrollTo(0,0);break;
  case 'kg':{if(!x)break;const id=x.order[x.i];const en=ent(x,id);const cur=readKg()??(p=>p?maxKg(p):0)(prev(id,x.w,x.d));en.kg=Math.max(0,Math.round((cur+Number(v))*100)/100);save(x);render(true);M()&&M().bump($('#kgin'));buzz(6);break}
  case 'rep':{V.rep=Math.max(0,Math.min(100,(V.rep||0)+Number(v)));const ri=$('#repin');if(ri)ri.value=V.rep;M()&&M().bump(ri);buzz(6);break}
  case 'setdone':{if(!x)break;audioOn();const id=x.order[x.i];const e=plan(x.d,x.w).find(p=>p.id===id);const kg=readKg();
    if(kg==null){toast('Önce ağırlığı yaz (vücut ağırlığı için 0)');M()&&M().shake($('#kgbox'));buzz([40,40,40]);$('#kgin').focus();break}
    act(x,y=>{const en=ent(y,id);const old=num(en.kg)!=null?en.kg:kg;const kk=Array.isArray(en.k)?en.k.slice(0,en.r.length):[];while(kk.length<en.r.length)kk.push(old);en.k=kk.map(v=>num(v)!=null?v:old);en.k.push(kg);en.kg=kg;en.r.push(V.rep);en.skip=false;V.fresh=y.id+'|'+id+'|'+(en.r.length-1);V.extra=null;if(en.r.length>=e.sets)en.done=true;
      if(!V.edit&&y.st==='live')y.rest={t0:Date.now(),min:e.rest[0],max:e.rest[1]}},null);
    V.extra=null;buzz(25);
    if(!V.edit&&x.st==='live')scheduleBeep(e.rest[0]);
    const en=x.ex[id];toast(`${en.r.length>e.sets?'Ekstra set':'Set '+en.r.length} kaydedildi`,true);break}
  case 'delset':{if(!x)break;const id=x.order[x.i];const e=plan(x.d,x.w).find(p=>p.id===id);act(x,y=>{const en=ent(y,id);en.r.splice(Number(v),1);if(Array.isArray(en.k))en.k.splice(Number(v),1);en.done=en.r.length>=e.sets},'Set silindi');V.repKey='';render(true);break}
  case 'extra':if(!x)break;V.extra=x.id+'|'+x.order[x.i];V.repKey='';render(true);break;
  case 'noextra':V.extra=null;V.repKey='';render();break;
  case 'next':{if(!x)break;act(x,y=>{const en=ent(y,y.order[y.i]);if(en.r.length)en.done=true;y.i=nextIdx(y)});V.repKey='';V.extra=null;render();scrollTo(0,0);break}
  case 'enough':{if(!x)break;act(x,y=>{ent(y,y.order[y.i]).done=true;y.i=nextIdx(y)},'Sonraki harekete geçildi');scrollTo(0,0);break}
  case 'skip':{if(!x)break;const nm=ALL.get(x.order[x.i]).name;act(x,y=>{const en=ent(y,y.order[y.i]);en.skip=true;y.i=nextIdx(y)},nm+' atlandı');scrollTo(0,0);break}
  case 'later':{if(!x)break;const pend=x.order.filter(id=>!exDone(x,id));if(pend.length<2){toast('Sırada başka hareket yok');break}
    const nm=ALL.get(x.order[x.i]).name;act(x,y=>{const id=y.order.splice(y.i,1)[0];y.order.push(id);if(y.i>=y.order.length||exDone(y,y.order[y.i]))y.i=nextIdx(y)},nm+' sona alındı');scrollTo(0,0);break}
  case 'undo':undo();break;
  case 'r30':if(x&&x.rest){x.rest.min+=30;x.rest.max+=30;save(x);audioOn();scheduleBeep(x.rest.min-(Date.now()-x.rest.t0)/1000);readySeen=0;tick()}break;
  case 'rclose':if(x){x.rest=null;scheduleBeep(0);save(x);render(true)}break;
  case 'list':{if(!x)break;const pl=plan(x.d,x.w);sheet(`<h3>Hareketler</h3>${x.order.map((id,i)=>{const e=pl.find(p=>p.id===id);const en=x.ex[id];const dn=en&&en.r&&en.r.length;const st=en&&en.skip?'atlandı':dn?fmtSets(en):'bekliyor';return `<button class="opt ${i===x.i?'cur':''}" data-a="jump" data-v="${i}">${esc(e?e.name:id)}<small>${e?e.sets+' × '+e.reps+' · ':''}${st}</small><span class="st">${en&&en.done?I.check:''}</span></button>`}).join('')}`);break}
  case 'jump':if(x){act(x,y=>{y.i=Number(v);const en=ent(y,y.order[y.i]);if(en.skip)en.skip=false});V.repKey='';V.extra=null;sheet('');scrollTo(0,0)}break;
  case 'menu':if(!x)break;if(V.edit){V.edit=false;V.v='sum';render();scrollTo(0,0);break}
    sheet(`<h3>Seans</h3><button class="opt" data-a="home">Ana ekrana dön<small>Seans açık kalır, süre işler</small></button><button class="opt" data-a="earlyfin">Bugünü bitir<small>Kalan hareketler yapılmadı olarak kalır</small></button><button class="opt danger" data-a="cancel">Antrenmanı iptal et<small>Bu seansın kayıtları silinir</small></button>`);break;
  case 'earlyfin':if(!x)break;{const left=x.order.filter(id=>!exDone(x,id)).length;if(!hasSets(x)){confirmBox('Hiç set yok','Bu seansta kayıtlı set yok. Bitirmek yerine iptal edebilirsin.','İptal et','cancelok',true);break}confirmBox('Bugünü bitir',`${left} hareket yapılmadı olarak kalacak.`,'Bitir','finish')}break;
  case 'cancel':if(!x)break;confirmBox('Antrenmanı iptal et',hasSets(x)?`Girdiğin ${Object.values(x.ex).reduce((s,e)=>s+(e.r?e.r.length:0),0)} set ve süre silinecek. Hemen ardından Geri al ile döndürebilirsin.`:'Süre sıfırlanır.','İptal et','cancelok',true);break;
  case 'cancelok':if(x){act(x,y=>{y.del=true;y.st='cancel';y.rest=null});scheduleBeep(0);sheet('');V.v='home';render();toast('Antrenman iptal edildi',true)}break;
  case 'finish':if(x){act(x,y=>{if(y.st==='live')y.t1=Date.now();y.st='done';y.rest=null;y.i=-1});scheduleBeep(0);sheet('');V.v='sum';V.edit=false;render();scrollTo(0,0)}break;
  case 'reopen':if(x){if(liveSes()&&liveSes().id!==x.id){toast('Önce açık olan seansı bitir');break}act(x,y=>{y.st='live';y.t1=null;y.i=nextIdx(y)},'Seans tekrar açıldı');V.v='work';render();scrollTo(0,0)}break;
  case 'edit':if(x){V.edit=true;act(x,y=>{y.i=0});V.v='work';render();scrollTo(0,0)}break;
  case 'cell':{const [k,d]=v.split('|');const id=sid(Number(k),d);const ex=ses(id);openSes(id);
    if(ex&&hasSets(ex)){V.v=ex.st==='live'?'work':'sum';V.edit=false;render();scrollTo(0,0);break}
    const pl=plan(d,Number(k));const y=ex||{id,w:Number(k),d,st:'done',t0:null,t1:null,i:0,order:pl.map(e=>e.id),ex:{},rest:null,u:0};if(!ex)save(y);V.edit=true;V.v='work';render();scrollTo(0,0);toast(`Hafta ${k} ${P[d].name}: kayıtları gir`);break}
  case 'exopen':exOpen(b.getAttribute('aria-expanded')!=='true');break;
  case 'ex':{if(V.ex===v){exOpen(false);break}V.ex=v;V.sel=null;const pk=$('#expick');
    if(pk&&M()&&M().on()){pk.querySelectorAll('.pko').forEach(o=>o.setAttribute('aria-selected',o.dataset.v===v));M().roll($('#exlbl'),v==='all'?'Tüm gün':exLabel(v));setTimeout(()=>{exOpen(false);setTimeout(()=>{render(true);drawG(true)},330)},180)}
    else{render(true);drawG(true)}break}
  case 'met':V.met=v;render(true);drawG(true);break;
  case 'pm':V.pm=v;V.sel=null;render(true);drawG(true);break;
  case 'pdy':V.pd=v;V.sel=null;render(true);drawG(true);break;
  case 'motion':M()&&M().setPref(v);render(true);break;
  case 'copy':{const txt=backupText();navigator.clipboard.writeText(txt).then(()=>{markBackup();render(true);toast('Yedek panoya kopyalandı')}).catch(()=>{const t=$('#imp');t.value=txt;t.select();toast('Metin kutuda, elle kopyala')});break}
  case 'download':{const blob=new Blob([backupText()],{type:'application/json'});const u=URL.createObjectURL(blob);const l=document.createElement('a');l.href=u;l.download=`kutle-sanati-yedek-${ymd(new Date())}.json`;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);markBackup();render(true);toast('Yedek dosyası indirildi');break}
  case 'import':importText($('#imp').value);break;
  }
});

/* ---------- boot ---------- */
M()&&M().autoList($('#toasts'));
render();
startSync();
}
