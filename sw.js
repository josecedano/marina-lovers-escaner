// Service worker minimo: hace instalable la app. Los datos siempre van a la red (nada de socios se guarda aqui).
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).catch(()=>new Response('Sin conexión',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})))});
