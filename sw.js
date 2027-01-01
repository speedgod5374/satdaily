const assets=["./","depth.js?v=60","views.js?v=60","workshop.js?v=60","studio6.css?v=60", "1600-icon.svg", "1600-logo.svg", "app.js?v=60", "appearance.css", "appearance.js?v=7", "board.css?v=6", "dark.css?v=7", "engine.css", "finish.css", "grain.svg", "icon-192.png", "icon-512.png", "index.html", "insights.js?v=30", "manifest.webmanifest", "polish.css", "practice-bank.js?v=40", "practice-focus.css", "prism-theme.css", "studio.css?v=13", "study-polish.css?v=12", "study.html?v=60", "style.css", "theme-base.css", "tidy.css?v=12", "workspace.css?v=60"]
const prefix='1600:'+self.registration.scope+':',version=prefix+'60'
const url=path=>new URL(path,self.registration.scope).href
const shell=new Set(assets.map(url))
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(assets.map(a=>new Request(url(a),{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET')return
 const path=new URL(r.url)
 if(r.mode==='navigate'&&[url('./'),url('index.html')].includes(path.origin+path.pathname))path.search=''
 if(!shell.has(path.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(version)
  try{
   const response=await fetch(r)
   if(response.ok)return response
   return await cache.match(path.href)||response
  }catch{return await cache.match(path.href)||Response.error()}
 })())
})
