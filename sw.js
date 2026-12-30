// робота без інтернету: файли програми лежать у кеші телефону; записи тут не зберігаються
const V='plus-minus-bf13d6dc4a',F=["./", "fonts.css", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest", "qr.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('plus-minus-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(V).then(c=>c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
