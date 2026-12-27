// abre pela copia do aparelho e atualiza por tras
const C='nmw12-3',F=['./','manrope-latin-500-normal.woff2','manrope-latin-700-normal.woff2','manrope-latin-800-normal.woff2','logo.png','icon.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x.startsWith('nmw12-')&&x!==C);
 await Promise.all(old.map(x=>caches.delete(x)));await clients.claim();
 // as versões 1 e 2 travavam ao reabrir: recarrega a tela que ficou presa
 if(old.includes('nmw12-1')||old.includes('nmw12-2'))for(const w of await clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{})})()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(registration.scope))return;
 const key=e.request.mode==='navigate'?'./':e.request;
 const net=fetch(e.request).then(r=>{if(r.ok&&!u.search){const k=r.clone();return caches.open(C).then(c=>c.put(key,k)).then(()=>r)}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(key).then(r=>r||net))});
