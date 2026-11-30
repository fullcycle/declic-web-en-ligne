const VERSION='mx3awt29',CACHE='declic-web-'+VERSION;
const BASE=new URL('./',self.location.href),PROJECT=new URL('__projects/',BASE).pathname;
self.addEventListener('install',event=>event.waitUntil((async()=>{const list=await (await fetch(new URL('offline-assets.json',BASE))).json(),cache=await caches.open(CACHE);for(const name of list)await cache.add(new URL(name,BASE));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('declic-web-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
async function projectRequest(request){
 if(request.method==='OPTIONS')return new Response(null,{headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET, POST, PUT, DELETE, OPTIONS'}});
 const url=new URL(request.url),parts=url.pathname.slice(PROJECT.length).split('/'),id=parts.shift(),root=decodeURIComponent(parts.shift()),path='/'+parts.join('/')+url.search;
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true}),owner=windows.find(client=>client.url.startsWith(BASE.href)&&!new URL(client.url).pathname.startsWith(PROJECT));
 if(!owner)return new Response('Rouvre Déclic Web pour utiliser le serveur PHP local.',{status:503,headers:{'content-type':'text/plain; charset=utf-8'}});
 const channel=new MessageChannel(),answer=new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Le moteur PHP ne répond pas. Rouvre ton studio.')),60000);channel.port1.onmessage=event=>{clearTimeout(timer);resolve(event.data);};});
 owner.postMessage({type:'declic-php-request',request:{id,root,path,method:request.method,headers:Object.fromEntries(request.headers),body:request.method==='GET'||request.method==='HEAD'?undefined:new Uint8Array(await request.arrayBuffer()),baseUrl:new URL('__projects/'+id+'/'+root+'/',BASE).href}},[channel.port2]);
 try{const result=await answer;if(!result.ok)throw Error(result.error);const value=result.value,headers=new Headers(value.headers);headers.set('Access-Control-Allow-Origin','*');headers.set('Cache-Control','no-store');return new Response(value.bytes,{status:value.status,headers});}catch(error){return new Response(error.message,{status:503,headers:{'content-type':'text/plain; charset=utf-8','Access-Control-Allow-Origin':'*'}});}
}
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(url.origin!==BASE.origin)return;if(url.pathname.startsWith(PROJECT)){event.respondWith(projectRequest(event.request));return;}event.respondWith((async()=>{const cached=await caches.match(event.request,{ignoreSearch:true});if(cached)return cached;const response=await fetch(event.request);return response;})());});
