/* AppNest Casino — offline cache. Bump V with every release. */
const V="casino-3.3.0";
const SHELL=["./","css/tables.css","js/core.js","js/tables.js","js/slots.js","css/slots.css","js/poker.js","css/poker.css","js/felt.js","css/felt.css","img/dice_red.webp","img/dice_ivory.webp","img/sym_dragon.webp","img/sym_tiger.webp","img/cab_vp.webp",
 ...["poker","ultimate","threecard","caribbean","paigow","baccarat","dragon","war","sicbo","chuck","craps"].map(k=>"img/pt_"+k+".webp"),"lib/three.min.js","POKER%203D.html","privacy_policy.html","manifest.webmanifest",
 "fonts/suez-one-hebrew-400-normal.woff2","fonts/suez-one-latin-400-normal.woff2","fonts/cinzel-latin-700-normal.woff2",
 "img/room.webp","img/bj_table.webp","img/frame.webp","img/wheel_bowl.webp","img/wheel_rotor.webp",
 "img/chip10.webp","img/chip25.webp","img/chip100.webp","img/chip500.webp","img/chip1000.webp","img/icon-192.png","img/icon-512.png",
 ...["classic","egypt","inca","asia","luxe","fruits","neon","treasure"].flatMap(k=>["img/bg_"+k+".webp","img/cab_"+k+".webp","img/sl_"+k+".webp"]),
 ...["slots","slots5","fruits","neon","treasure","poker","ultimate","threecard","caribbean","paigow","videopoker","poker3d","bj","roul","baccarat","dragon","war","sicbo","chuck","craps"].map(k=>"img/th_"+k+".webp")];
const isHTML=r=>(r.headers.get("content-type")||"").includes("text/html");
/* Cloudflare redirects /index.html to /; a redirected answer must be rebuilt before it can serve a page */
const clean=async r=>r.redirected?new Response(await r.blob(),{status:r.status,statusText:r.statusText,headers:r.headers}):r;
/* a missing file on Cloudflare Pages can come back as the home page with status 200 */
const good=(req,r)=>r&&r.status===200&&(!isHTML(r)||req.mode==="navigate"||/(\/|\.html)$/.test(decodeURIComponent(new URL(req.url).pathname)));
async function put(c,url){
  const req=new Request(url,{cache:"reload"}),r=await fetch(req);
  if(good(req,r)) await c.put(req.url,await clean(r));
}
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>Promise.allSettled(SHELL.map(u=>put(c,u)))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const q=e.request; if(q.method!=="GET"||new URL(q.url).origin!==location.origin) return;
  if(q.mode==="navigate"||q.destination==="iframe"){           // pages: newest first, saved copy when offline
    e.respondWith((async()=>{ const c=await caches.open(V),u=new URL(q.url),key=/(^|\/)(index\.html|CASINO\.html)?$/.test(u.pathname)?new URL("./",location).href:u.origin+u.pathname;
      try{ const r=await clean(await fetch(q)); if(good(q,r)) c.put(key,r.clone()); return r; }
      catch(x){ return (await c.match(key))||(await c.match(new URL("./",location).href))||Response.error(); } })());
    return;
  }
  e.respondWith((async()=>{ const c=await caches.open(V),hit=await c.match(q,{ignoreSearch:true}); if(hit) return hit;
    const r=await fetch(q); if(good(q,r)) c.put(q,r.clone()); return r; })());
});
