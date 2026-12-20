// Install the complete edition as one transaction, keeping the previous offline
// game available if a train loses its connection during the update.
const cacheName='quai13-guichet-06c';
const core=[
  './','./index.html','./manifest.webmanifest','./style.css?edition=3',
  './station.svg','./station-192.png','./station-512.png','./station-mask.png',
  './cover.webp','./office-fallback.webp',
  './portraits/travelers-01.webp','./portraits/travelers-02.webp','./portraits/travelers-03.webp',
  './portraits/travelers-04.webp','./portraits/ban.webp',
  './edition3.js','./edition3.js?edition=3','./desk.js','./casework.js','./casework-a.js','./casework-b.js','./casework-c.js','./casework-d.js','./casework-view.js','./mysteries.js','./portraits.js','./save3.js','./inspection.js',
  './cases.js','./investigations.js','./catalogue.js','./progress.js',
  './cabinet-a.js','./cabinet-b.js','./heritage-a.js','./heritage-b.js',
  './new-objects.js','./new-evidence.js','./original-evidence.js',
  './objects.js','./objects.js?edition=2','./render.js','./soft-render.js',
  './office.js','./sound.js','./picking.js'
];
const home=new URL('./',self.registration.scope).href;
const index=new URL('./index.html',home).href;
const urls=new Set(core.map(path=>new URL(path,home).href));

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    await cache.addAll([...urls].map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    const obsolete=keys.filter(key=>key.startsWith('quai13-guichet-')&&key!==cacheName);
    // Edition 2 handled the first navigation from its own index cache. Capture
    // those live game windows before switching controllers; first installs have none to refresh.
    const windows=obsolete.length ? await self.clients.matchAll({type:'window',includeUncontrolled:true}) : [];
    await Promise.all(obsolete.map(key=>caches.delete(key)));
    await self.clients.claim();
    for(const client of windows){
      const url=new URL(client.url),page=url.origin+url.pathname;
      if(page===home||page===index){
        // Navigation may wait for this activate event to settle before dispatching fetch.
        // Queue it now without making activation depend on its response.
        void client.navigate(client.url).catch(()=>{});
      }
    }
  })());
});

self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin)return;
  const navigation=req.mode==='navigate' && (url.origin+url.pathname===home||url.origin+url.pathname===index);
  const key=navigation?home:url.href;
  if(!urls.has(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    return (await cache.match(key)) || fetch(req);
  })());
});
