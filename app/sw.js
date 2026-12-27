const C='nmw12-1',F=['./','manrope-latin-500-normal.woff2','manrope-latin-700-normal.woff2','manrope-latin-800-normal.woff2','logo.png','icon.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nmw12-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
 const nav=e.request.mode==='navigate';
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!u.search){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(nav?'./':e.request,k)))}return r}).catch(()=>caches.match(nav?'./':e.request).then(r=>r||Response.error())))});
