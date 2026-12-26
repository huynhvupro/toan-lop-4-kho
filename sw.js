/* Chạy không cần mạng: có mạng thì lấy bản mới nhất, mất mạng (hoặc quá 4 giây) thì dùng bản đã lưu */
const C="toan4-v4",F=["./","index.html","data.js","gen.js","kntt.js","them.js","hard.js","tv-doc.js","tv.js","hsg.js","bai.js","pro.js","app.js","muc.js","cai.js","manifest.webmanifest","icons/logo.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-180.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("toan4-")&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r,{ignoreSearch:true});
  const net=fetch(r,{cache:"no-cache"}).then(x=>{if(x.ok&&!x.redirected)c.put(r,x.clone());return x});
  if(!old)return net;
  net.catch(()=>{});
  return Promise.race([net.then(x=>x.ok?x:old).catch(()=>old),new Promise(t=>setTimeout(()=>t(old),4000))])})())});
