const files=["reader.css","reader.js","assets/flower-dance.mp3","./", "index.html", "project1.html", "project2.html", "project3.html", "project4.html", "project5.html", "assets/7.avif", "assets/flow4.webp", "assets/health2.webp", "assets/health3.webp", "assets/6.avif", "assets/14.jpg", "assets/28.jpg", "assets/mobile1.webp", "assets/health4.webp", "assets/29.jpg", "assets/15.jpg", "assets/17.jpg", "assets/1.avif", "assets/flow2.webp", "assets/16.jpg", "assets/12.jpg", "assets/flow3.webp", "assets/2.webp", "assets/0.avif", "assets/13.jpg", "assets/39.jpg", "assets/11.jpg", "assets/health5.webp", "assets/10.jpg", "assets/38.jpg", "assets/21.jpg", "assets/35.jpg", "assets/health6.webp", "assets/mobile3.webp", "assets/34.jpg", "assets/20.jpg", "assets/36.jpg", "assets/22.jpg", "assets/3.svg", "assets/23.jpg", "assets/37.jpg", "assets/33.jpg", "assets/27.jpg", "assets/flow1.webp", "assets/26.jpg", "assets/32.jpg", "assets/18.jpg", "assets/24.jpg", "assets/30.jpg", "assets/mobile2.webp", "assets/health7.webp", "assets/31.jpg", "assets/25.jpg", "assets/19.jpg", "assets/42.jpg", "assets/5.avif", "assets/43.jpg", "assets/41.jpg", "assets/9.avif", "assets/40.jpg", "assets/44.jpg", "assets/mobile4.webp", "assets/health1.webp", "assets/8.avif", "assets/45.jpg", "assets/4.avif"];
const nameCache='yy-portfolio-v2';
const paths=new Set(files.map(f=>new URL(f,self.registration.scope).pathname));
self.addEventListener('install',e=>e.waitUntil((async()=>{
const c=await caches.open(nameCache);
for(let i=0;i<files.length;i+=5)await c.addAll(files.slice(i,i+5));
await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url);
if(e.request.method!=='GET'||u.origin!==location.origin||!paths.has(u.pathname))return;
e.respondWith((async()=>{const c=await caches.open(nameCache);
try{const r=await fetch(e.request);if(r.ok){try{await c.put(u.pathname,r.clone())}catch{}}return r}
catch{ return await c.match(u.pathname)||Response.error()}})())});