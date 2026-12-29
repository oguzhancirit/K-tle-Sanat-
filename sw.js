/* Kütle Sanatı · çevrimdışı önbellek. Dosya eklenince SURUM artırılır. */
const SURUM='ks-v14';
/* index.html bu üç dosyayı ?v= ile çağırır; sürüm artınca aynı sayıyı burada da artır */
const SV='?v=14';
const DOSYALAR=['./','index.html','style.css'+SV,'app.js'+SV,'animations.js'+SV,'manifest.webmanifest',
'vendor/anime-4.5.0.umd.min.js','vendor/countUp-2.10.1.umd.js','vendor/auto-animate-0.10.2.mjs',
'icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',
'fonts/archivo-latin-400-normal.woff2','fonts/archivo-latin-ext-400-normal.woff2',
'fonts/archivo-latin-500-normal.woff2','fonts/archivo-latin-ext-500-normal.woff2',
'fonts/archivo-latin-600-normal.woff2','fonts/archivo-latin-ext-600-normal.woff2',
'fonts/archivo-latin-700-normal.woff2','fonts/archivo-latin-ext-700-normal.woff2',
'fonts/big-shoulders-display-latin-700-normal.woff2','fonts/big-shoulders-display-latin-ext-700-normal.woff2',
'fonts/big-shoulders-display-latin-800-normal.woff2','fonts/big-shoulders-display-latin-ext-800-normal.woff2',
'fonts/big-shoulders-display-latin-900-normal.woff2','fonts/big-shoulders-display-latin-ext-900-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SURUM).then(c=>c.addAll(DOSYALAR.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==SURUM).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // Sayfa: önce ağ (güncel sürüm), yoksa önbellek. Diğer dosyalar: önce önbellek.
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(SURUM).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
