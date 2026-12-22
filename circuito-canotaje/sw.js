// Cambiá el número al subir una versión nueva.
const V='circuito-3',F=["./", "manifest.webmanifest", "i180.png", "i192.png", "i512.png", "f/r500.woff2", "f/r600.woff2", "f/r700.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('circuito-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){const red=fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put('./',c))}return x});
  // Con poca señal no espera más de 3 s: abre la copia guardada.
  const copia=()=>caches.match('./').then(x=>x||red);
  e.respondWith(Promise.race([red,new Promise(s=>setTimeout(s,3000)).then(copia)]).catch(copia))}
 else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
