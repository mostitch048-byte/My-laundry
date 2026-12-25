const C='laundry-pwa-ad2983d7',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const SDK=['app','auth','firestore'].map(n=>'https://www.gstatic.com/firebasejs/13.5.1/firebase-'+n+'.js');
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll([...F,...SDK])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('laundry-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||!(u.startsWith(self.location.origin)||SDK.includes(u)))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
