const CAIXA='dtm-6b818010705a',TUDO=["./","aplicativo.bin","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","icone-512-borda.png"];
addEventListener('install',e=>e.waitUntil(caches.open(CAIXA).then(c=>c.addAll(TUDO.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('dtm-')&&n!==CAIXA).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(CAIXA).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
