const VERSION='mxapqrvt',CACHE='declic-web-'+VERSION;
const BASE=new URL('./',self.location.href),PROJECT=new URL('__projects/',BASE).pathname;
self.addEventListener('install',event=>event.waitUntil((async()=>{const list=await (await fetch(new URL('offline-assets.json',BASE))).json(),cache=await caches.open(CACHE);for(const name of list)await cache.add(new URL(name,BASE));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('declic-web-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function mainClients(windows){return windows.filter(client=>{const url=new URL(client.url);return url.origin===BASE.origin&&(url.pathname===BASE.pathname||url.pathname===new URL('index.html',BASE).pathname);}).sort((a,b)=>String(a.id||'').localeCompare(String(b.id||'')));}
function recoveryResponse(request,{ownerMissing=false}={}){
 const url=new URL(request.url),retry=url.pathname+url.search;
 const explanation=ownerMissing?'Ouvre la fenêtre principale de Déclic Web, puis réaffiche cette page.':'Le moteur local a besoin de redémarrer. Les fichiers déjà enregistrés de ton projet sont conservés.';
 const formWarning=request.method==='GET'||request.method==='HEAD'?'':'<p class="attention">Ton formulaire a peut-être déjà été enregistré. Réaffiche la page pour vérifier le résultat avant de refaire cette action.</p>';
 const html=`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Reprendre mon aperçu — Déclic Web</title><style>body{margin:0;background:#f1f5f8;color:#18394c;font:18px/1.65 system-ui,sans-serif}main{max-width:38rem;margin:5vh auto;padding:1.5rem}h1{font-size:clamp(1.6rem,6vw,2.4rem);line-height:1.2}.attention{padding:1rem;border-left:4px solid #a76b00;background:#fff0c8}a{display:inline-block;background:#174d7a;color:white;padding:.75rem 1rem;border-radius:.5rem;text-decoration:none;font-weight:700}a:focus-visible{outline:3px solid #9a5700;outline-offset:4px}small{display:block;margin-top:1rem}</style><main><h1>Reprenons ton aperçu</h1><p role="alert">${explanation}</p>${formWarning}<p><a href="${escapeHTML(retry)}">Réafficher la page</a></p><small>Si le problème revient, garde une copie de ton projet ZIP et consulte la console du studio. Ton code et ton histoire restent dans le guide.</small></main></html>`;
 return new Response(html,{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'"}});
}
async function projectRequest(request){
 if(request.method==='OPTIONS')return new Response(null,{headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET, POST, PUT, DELETE, OPTIONS'}});
 let channel,timer;
 try{
  const url=new URL(request.url),parts=url.pathname.slice(PROJECT.length).split('/'),id=parts.shift(),root=decodeURIComponent(parts.shift()),path='/'+parts.join('/')+url.search;
  // A detached editor/console also shares the app origin but cannot answer PHP.
  // Pick a real main window, consistently, rather than whichever tab was focused.
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true}),owner=mainClients(windows)[0];
  if(!owner)return recoveryResponse(request,{ownerMissing:true});
  channel=new MessageChannel();
  const answer=new Promise((resolve,reject)=>{
   timer=setTimeout(()=>reject(Error('Le moteur PHP ne répond pas.')),60000);
   channel.port1.onmessage=event=>resolve(event.data);
   channel.port1.onmessageerror=()=>reject(Error('La réponse du moteur est incomplète.'));
  });
  owner.postMessage({type:'declic-php-request',request:{id,root,path,method:request.method,headers:Object.fromEntries(request.headers),body:request.method==='GET'||request.method==='HEAD'?undefined:new Uint8Array(await request.arrayBuffer()),baseUrl:new URL('__projects/'+id+'/'+root+'/',BASE).href}},[channel.port2]);
  const result=await answer;
  if(!result.ok)throw Error(result.error);
  const value=result.value,headers=new Headers(value.headers);
  headers.set('Access-Control-Allow-Origin','*');headers.set('Cache-Control','no-store');
  return new Response(value.bytes,{status:value.status,headers});
 }catch{
  // Never resend an interrupted POST: PHP may already have written the JSON.
  // The explicit link starts a GET, allowing the pupil to inspect what was saved.
  return recoveryResponse(request);
 }finally{clearTimeout(timer);channel?.port1.close();channel?.port2.close();}
}
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(url.origin!==BASE.origin)return;if(url.pathname.startsWith(new URL('__lab/',BASE).pathname)){event.respondWith((async()=>{const cache=await caches.open('declic-lab-previews');return await cache.match(event.request)||new Response('Relance cet essai depuis le laboratoire.',{status:404,headers:{'Content-Type':'text/plain; charset=utf-8'}});})());return;}if(url.pathname.startsWith(PROJECT)){event.respondWith(projectRequest(event.request));return;}event.respondWith((async()=>{const cached=await caches.match(event.request,{ignoreSearch:true});if(cached)return cached;const response=await fetch(event.request);return response;})());});
