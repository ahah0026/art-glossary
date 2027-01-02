const VERSION='8.1';
const CACHE='art-glossary-2027-01-02-v8-1';
const ASSETS=['./','./index.html','./style.css?v=8.1','./data.js?v=8.1','./app.js?v=8.1','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png'];
const scope=new URL('./',self.location.href);
const appUrls=new Set(ASSETS.map(x=>new URL(x,scope).pathname));
const versionedUrls=new Set(ASSETS.filter(x=>x.includes('?')).map(x=>new URL(x,scope).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
async function cleanPreviousCaches(all=false){
  const keys=await caches.keys();
  // An older worker's last in-flight request can recreate its cache during handover.
  // In later checks remove only known older version patterns, not an upcoming install.
  const old=key=>key==='art-glossary-old'||/^art-glossary-(?:\d{4}-\d{2}-\d{2}-)?v(?:[0-6](?:[.-].*)?|7(?:[.-][012])?|8(?:[.-]0)?)$/.test(key);
  await Promise.all(keys.filter(key=>key!==CACHE&&(all?key.startsWith('art-glossary-'):old(key))).map(key=>caches.delete(key)));
}
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{await self.clients.claim();await cleanPreviousCaches(true)})());
});
self.addEventListener('message',event=>{
  if(event.data?.type!=='CHECK_OFFLINE'||!event.ports?.[0])return;
  event.waitUntil((async()=>{
    try{
      await cleanPreviousCaches();
      const cache=await caches.open(CACHE);
      const responses=await Promise.all(ASSETS.map(asset=>cache.match(new URL(asset,scope).href)));
      event.ports[0].postMessage({version:VERSION,ready:responses.every(response=>response?.ok)});
    }catch{event.ports[0].postMessage({version:VERSION,ready:false})}
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  if(req.mode==='navigate'||appUrls.has(url.pathname)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      // The versioned JS, CSS and dataset must agree with the matching HTML.
      if(versionedUrls.has(url.href)){
        const cached=await cache.match(req);
        if(cached)return cached;
      }
      try{
        const response=await fetch(req,{cache:'no-store'});
        if(!response.ok)throw new Error('Network response not OK');
        if(appUrls.has(url.pathname)||req.mode==='navigate')await cache.put(req,response.clone());
        return response;
      }catch{
        const cached=await cache.match(req,{ignoreSearch:true});
        if(cached)return cached;
        if(req.mode==='navigate')return(await cache.match('./index.html'))||Response.error();
        return Response.error();
      }
    })());
  }
});
