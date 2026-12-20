const V="mq-v5";
const CORE=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(async c=>{if(!(await c.match("./index.html")))await c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(r.cache==="reload"||r.cache==="no-store"||u.searchParams.has("chk"))return;
  if(u.origin===location.origin){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match("./index.html"))));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));
  }
});

self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(c=>c.length?c[0].focus():clients.openWindow("./index.html")))});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(_){d={body:e.data?e.data.text():""}}e.waitUntil(self.registration.showNotification(d.title||"مدیریت قسط",{body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",dir:"rtl",lang:"fa",tag:d.tag}))});
