const V='ryu-v10';
const ASSETS=['./','index.html','manifest.webmanifest','ryu_body.webp','ryu_head.webp','ryu_arm.webp','ryu_pupil.webp','ryu_tail.webp','ryu_headb.webp','ryu_eyes.webp','ryu_halo.webp','fonts/fonts.css','fonts/shippori-mincho-latin-800-normal.woff2','fonts/shippori-mincho-latin-ext-800-normal.woff2','fonts/zen-kaku-gothic-new-latin-400-normal.woff2','fonts/zen-kaku-gothic-new-latin-500-normal.woff2','fonts/zen-kaku-gothic-new-latin-700-normal.woff2','fonts/zen-kaku-gothic-new-latin-900-normal.woff2','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate'||new URL(e.request.url).pathname.endsWith('index.html')){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match('index.html'))));
});
