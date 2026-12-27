// abre pela copia do aparelho e atualiza por tras
const C='nmw12-2',F=['./','manrope-latin-500-normal.woff2','manrope-latin-700-normal.woff2','manrope-latin-800-normal.woff2','logo.png','icon.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nmw12-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(registration.scope))return;
 const key=e.request.mode==='navigate'?'./':e.request;
 const net=fetch(e.request).then(r=>{if(r.ok&&!u.search){const k=r.clone();return caches.open(C).then(c=>c.put(key,k)).then(()=>r)}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(key).then(r=>r||net))});
