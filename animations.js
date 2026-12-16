/* Kütle Sanatı · hareket katmanı
   anime.js 4.5.0 (giriş, sıralı belirme, sayfa ve alt panel geçişleri),
   countUp.js 2.10.1 (özet rakamları), auto-animate 0.10.2 (bildirim yığını).
   Tüm çağrılar isteğe bağlıdır: kütüphane yüklenmezse veya hareket kapalıysa
   öğeler doğrudan son hâlinde görünür. */
(function(){
  const KEY='kutle-sanati-hareket';            // 'sistem' | 'acik' | 'kapali'
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  let pref='sistem';
  try{pref=localStorage.getItem(KEY)||'sistem'}catch(e){}
  const A=()=>window.anime||null;
  const on=()=>pref==='acik'||(pref==='sistem'&&!mq.matches);
  function sync(){document.documentElement.classList.toggle('no-motion',!on())}
  sync();
  (mq.addEventListener?mq.addEventListener('change',sync):mq.addListener(sync));

  const EASE='out(4)';
  function anim(t,p){const a=A();if(!a||!on()||!t)return null;try{return a.animate(t,p)}catch(e){return null}}
  function stagger(v,o){const a=A();return a?a.stagger(v,o):0}

  /* Ekran ilk açıldığında ya da ekran değiştiğinde */
  function enter(root,view){
    if(!on()||!A()||!root)return;
    const blocks=[...root.children].filter(el=>el.matches('section'));
    anim(blocks,{opacity:[0,1],translateY:[18,0],duration:420,delay:stagger(55),ease:EASE});
    const plate=root.querySelector('.plate');
    if(plate)anim(plate,{translateX:['45%','0%'],rotate:[200,0],opacity:[0,1],duration:900,delay:80,ease:'out(3)'});
    const go=root.querySelector('.go');
    if(go)anim(go,{scale:[.92,1],opacity:[0,1],duration:520,delay:260,ease:'outBack(1.6)'});
    const bar=root.querySelector('.mbar i');
    if(bar)anim(bar,{scaleX:[0,1],duration:700,delay:300,ease:EASE});
    const rows=root.querySelectorAll('.list li,.res li,.weekrow .wd');
    if(rows.length)anim(rows,{opacity:[0,1],translateY:[10,0],duration:340,delay:stagger(40,{start:160}),ease:EASE});
    const plates=root.querySelectorAll('svg.bar .pl');
    if(plates.length)anim(plates,{translateX:[140,0],opacity:[0,1],duration:560,delay:stagger(90,{start:200}),ease:EASE});
    if(view==='sum')confetti(root);
  }
  /* Egzersiz değişince yalnızca üst başlık ve set kartı */
  function swap(root){
    if(!on()||!A()||!root)return;
    anim(root.querySelectorAll('.exname,.meta,.last,.tag'),{opacity:[0,1],translateX:[24,0],duration:380,delay:stagger(40),ease:EASE});
    anim(root.querySelectorAll('.set'),{opacity:[0,1],translateY:[8,0],duration:300,delay:stagger(35,{start:120}),ease:EASE});
  }
  /* Yeni kaydedilen set satırı */
  function fresh(el){if(el)anim(el,{scale:[.94,1],opacity:[.2,1],duration:420,ease:'outBack(1.8)'})}
  /* Rakam değişimi (kg, tekrar) */
  function bump(el){if(el)anim(el,{scale:[1.12,1],duration:260,ease:'out(3)'})}
  /* Hatalı giriş */
  function shake(el){if(el)anim(el,{translateX:[0,-10,9,-6,4,0],duration:420,ease:'inOut(2)'})}
  /* Dinlenme bitti: tek seferlik vurgu (sürekli dönen süs yok) */
  function ready(el,btn){
    if(el)anim(el,{translateY:[-8,0],duration:500,ease:'outBack(2)'});
    if(btn)anim(btn,{scale:[1,1.04,1],duration:600,ease:'inOut(2)'});
  }
  function restIn(el){if(el)anim(el,{translateY:['100%','0%'],duration:420,ease:EASE})}

  /* Alt panel */
  function sheetIn(sh){
    if(!sh)return;const p=sh.querySelector('.p');
    anim(sh,{opacity:[0,1],duration:200,ease:'linear'});
    anim(p,{translateY:['100%','0%'],duration:380,ease:EASE});
  }
  function sheetOut(sh,done){
    const p=sh&&sh.querySelector('.p');
    if(!sh||!on()||!A()){done();return}
    let fin=false;const end=()=>{if(!fin){fin=true;done()}};
    anim(sh,{opacity:[1,0],duration:220,delay:80,ease:'linear'});
    const a=anim(p,{translateY:['0%','100%'],duration:260,ease:'in(3)',onComplete:end});
    if(!a)end();else setTimeout(end,500);
  }

  /* Sayıların sayarak oluşması (data-cu="değer", data-dec="ondalık") */
  function counts(root){
    if(!root)return;
    root.querySelectorAll('[data-cu]').forEach(el=>{
      const v=Number(el.dataset.cu);if(!isFinite(v))return;
      const dec=Number(el.dataset.dec||0);
      const fmt=n=>dec?n.toFixed(dec).replace('.',','):Math.round(n).toLocaleString('tr-TR');
      if(!on()||!window.countUp||!window.countUp.CountUp||v===0){el.textContent=fmt(v)+(el.dataset.suf||'');return}
      try{
        const c=new window.countUp.CountUp(el,v,{duration:1.1,decimalPlaces:dec,separator:'.',decimal:',',suffix:el.dataset.suf||'',useEasing:true});
        if(c.error)el.textContent=fmt(v);else c.start();
      }catch(e){el.textContent=fmt(v)}
    });
  }

  /* Seans bitince ağırlık plakası renklerinde kısa bir dökülme */
  function confetti(root){
    const host=root&&root.querySelector('.sum');if(!host||!A())return;
    const cols=['var(--on)','#161616','rgba(255,255,255,.65)'];
    const layer=document.createElement('div');
    layer.setAttribute('aria-hidden','true');
    layer.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden';
    host.style.position='relative';
    for(let i=0;i<18;i++){
      const s=document.createElement('i');const w=6+Math.random()*8;
      s.style.cssText=`position:absolute;top:-20px;left:${Math.random()*100}%;width:${w}px;height:${w*2.4}px;border-radius:2px;background:${cols[i%3]}`;
      layer.appendChild(s);
    }
    host.appendChild(layer);
    anim(layer.children,{translateY:()=>[0,host.clientHeight*(.55+Math.random()*.4)],rotate:()=>[0,(Math.random()-.5)*540],opacity:[1,0],duration:()=>1300+Math.random()*700,delay:stagger(35),ease:'out(2)',onComplete:()=>layer.remove()});
    setTimeout(()=>layer.remove(),3000);
  }

  /* auto-animate: bildirim yığınına ekleme / çıkarma */
  function autoList(el){
    if(!el||!window.autoAnimate||el.__aa)return;
    try{el.__aa=window.autoAnimate(el,{duration:220,easing:'ease-out'});if(!on())el.__aa.disable()}catch(e){}
  }
  function refreshAuto(){document.querySelectorAll('.toasts').forEach(el=>{if(el.__aa)on()?el.__aa.enable():el.__aa.disable()})}

  function setPref(v){pref=v;try{localStorage.setItem(KEY,v)}catch(e){}sync();refreshAuto()}

  window.Motion={on,pref:()=>pref,setPref,enter,swap,fresh,bump,shake,ready,restIn,sheetIn,sheetOut,counts,autoList};
})();
