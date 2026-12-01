// Version is replaced with the Git commit SHA at deploy time (see vercel.json) so every push updates players.
const V='__V__',C='tk-'+V,AC='tk-assets';
const A=['./','index.html','css/style.css','css/premium.css','css/pet.css','css/polish.css','css/rewards.css','css/ui2.css','js/main.js','js/car-loader.js','js/extras.js','js/content.js','js/account.js','js/gauth.js','js/vip.js','js/frames-data-a.js','js/frames-data-b.js','js/frames.js','js/board.js','js/pet.js','js/rewards.js','js/polish.js','js/shop2.js','js/world2.js','js/ui2.js','js/style-imgs.js','manifest.json','icon.svg','favicon.ico','icon-16.png','icon-32.png','icon-48.png','icon-64.png','icon-96.png','icon-128.png','icon-180.png','icon-192.png','icon-256.png','icon-512.png','icon-maskable-512.png','og-image.jpg'];
const M=['models/Textures/colormap.png','models/debris-bumper.glb','models/debris-plate-a.glb','models/debris-plate-b.glb','models/debris-spoiler-a.glb','models/debris-spoiler-b.glb','models/delivery-flat.glb','models/hatchback-sports.glb','models/lights/headlight.glb','models/lights/taillight.glb','models/police.glb','models/q/Cop.glb','models/q/NormalCar1.glb','models/q/NormalCar2.glb','models/q/SUV.glb','models/q/SportsCar.glb','models/q/SportsCar2.glb','models/q/Taxi.glb','models/sedan-sports.glb','models/sedan.glb','models/style/s1.b64.0.txt','models/style/s1.b64.1.txt','models/style/s2.b64.0.txt','models/style/s2.b64.1.txt','models/style/s2.b64.2.txt','models/style/s3.b64.0.txt','models/style/s3.b64.1.txt','models/style/s4.b64.0.txt','models/style/s4.b64.1.txt','models/style/s4.b64.2.txt','models/style/s5.b64.0.txt','models/style/s5.b64.1.txt','models/style/s5.b64.2.txt','models/style/s6.b64.0.txt','models/style/s6.b64.1.txt','models/suv-luxury.glb','models/suv.glb','models/t/Textures/colormap.png','models/t/vehicle-drag-racer.glb','models/t/vehicle-monster-truck.glb','models/t/vehicle-racer-low.glb','models/t/vehicle-racer.glb','models/t/vehicle-speedster.glb','models/t/vehicle-suv.glb','models/t/vehicle-truck.glb','models/t/vehicle-vintage-racer.glb','models/t/wheel-large.glb','models/t/wheel-medium.glb','models/t/wheel-small.glb','models/taxi.glb','models/truck-flat.glb','models/van.glb'];
const X=['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js','https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/DRACOLoader.js','https://fonts.googleapis.com/css2?family=Cairo:wght@600;800&family=Poppins:wght@800&display=swap'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(C);
  await Promise.allSettled([...A.map(u=>c.add(u)),...X.map(u=>c.add(new Request(u,{mode:'no-cors'})))]);
  const a=await caches.open(AC);
  await Promise.allSettled(M.map(async u=>{ try{ if(!(await a.match(u))) await a.add(u); }catch(e){} }));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n!==AC).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Network first (always the newest version when online); after 4s or when offline, use the last downloaded copy.
async function nf(r){
  const isM=new URL(r.url).pathname.indexOf('/models/')===0;
  const c=await caches.open(isM?AC:C);
  const p=fetch(r).then(res=>{if(res&&res.status!==206&&(res.ok||res.type==='opaque'))c.put(r,res.clone()).catch(()=>{});return res});
  p.catch(()=>{});
  try{return await Promise.race([p,new Promise((_,j)=>setTimeout(j,4000))])}
  catch(e){
    const m=await c.match(r,{ignoreSearch:r.mode==='navigate'})||(r.mode==='navigate'?await c.match('index.html'):null);
    return m||p;
  }
}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).pathname.startsWith('/api/'))return;e.respondWith(nf(r))});
