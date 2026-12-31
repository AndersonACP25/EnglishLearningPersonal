/* ELP offline packs: explicit downloads, verified immutable resources, atomic activation. */
importScripts('/offline-policy.js');
const RUNTIME='elp-offline-v3';
const META='elp-pack-meta-v1';
const PACK='elp-pack-v1-';
const POINTER='/__elp_pack_active__';
const OFFLINE='/offline.html';
const OFFLINE_EN='/offline-en.html';
const policy=self.ELPOffline;
let busy=false;
let currentDownload=null;
const cacheable=r=>r.ok&&r.type==='basic'&&!/\b(?:no-store|private)\b/i.test(r.headers.get('cache-control')||'');
self.addEventListener('install',event=>event.waitUntil(caches.open(RUNTIME).then(c=>c.addAll([OFFLINE,OFFLINE_EN,'/img/elp-logo.svg','/img/icon-192.png','/manifest.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));

async function active(){
  const value=await (await caches.open(META)).match(POINTER);
  if(!value)return null;
  try{
    const data=await value.json();
    return typeof data.name==='string'&&data.name.startsWith(PACK)&&await caches.has(data.name)?data:null;
  }catch{return null;}
}
async function status(){
  const data=await active();
  if(!data)return null;
  const cache=await caches.open(data.name);
  const keys=await cache.keys();
  return keys.length===data.count?data:null;
}
async function digest(response){
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await response.arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join('');
}
async function download(selection,send,id,expectedVersion){
  if(busy)throw Error('Download already running');
  busy=true;
  const controller=new AbortController();
  currentDownload={id,controller,committing:false};
  const signal=controller.signal;
  let staging;
  try{
    const res=await fetch('/offline-manifest.json',{cache:'no-store',credentials:'same-origin',signal});
    if(!res.ok)throw Error('Manifest unavailable');
    const manifest=policy.validate(await res.json());
    if(expectedVersion&&manifest.version!==expectedVersion)throw Error('Manifest changed; estimate again');
    const entries=policy.select(manifest,selection);
    if(!entries.length)throw Error('Empty download');
    const previous=await active();
    // Remove abandoned staging caches, never the currently active package.
    for(const key of await caches.keys())if(key.startsWith(PACK)&&key!==previous?.name)await caches.delete(key);
    signal.throwIfAborted();
    staging=PACK+manifest.version+'-'+crypto.randomUUID();
    const target=await caches.open(staging);
    const previousCache=previous?await caches.open(previous.name):null;
    let bytes=0,done=0,count=0;
    const totalBytes=entries.reduce((n,e)=>n+e.bytes,0);
    // Sequential requests deliberately limit peak memory and network pressure.
    for(const entry of entries){
      signal.throwIfAborted();
      const valid=async response=>!!response&&cacheable(response)&&new URL(response.url).origin===self.location.origin&&await digest(response.clone())===entry.sha256;
      const response=await policy.reuseOrFetch(entry,{
        match: url=>previousCache?previousCache.match(url):undefined,
        valid,
        fetch: url=>fetch(url,{cache:'reload',credentials:'same-origin',signal}),
        signal
      });
      const keys=entry.group==='assets'? [entry.url]:policy.aliases(entry.url);
      for(const key of keys){signal.throwIfAborted();await target.put(key,response.clone());count++;}
      bytes+=entry.bytes;done++;
      send({type:'progress',done,total:entries.length,bytes,totalBytes});
    }
    signal.throwIfAborted();
    currentDownload.committing=true;
    const data={name:staging,version:manifest.version,selection,bytes,count,resources:entries.length,downloadedAt:new Date().toISOString()};
    // The pointer changes only after every response is validated and written.
    await (await caches.open(META)).put(POINTER,new Response(JSON.stringify(data)));
    staging=null;
    if(previous&&previous.name!==data.name)await caches.delete(previous.name).catch(()=>{});
    return data;
  }catch(error){
    if(signal.aborted)throw Error('ELP_CANCELLED');
    throw error;
  }finally{
    if(staging)await caches.delete(staging).catch(()=>{});
    currentDownload=null;
    busy=false;
  }
}
self.addEventListener('message',event=>{
  const port=event.ports[0];
  if(!port)return;
  const send=data=>port.postMessage(data);
  event.waitUntil((async()=>{
    try{
      const {type,selection,id,expectedVersion}=event.data||{};
      if(type==='ELP_OFFLINE_STATUS')send({type:'complete',data:await status()});
      else if(type==='ELP_OFFLINE_ESTIMATE'){
        const response=await fetch('/offline-manifest.json',{cache:'no-store',credentials:'same-origin'});
        if(!response.ok)throw Error('Manifest unavailable');
        const manifest=policy.validate(await response.json());
        const entries=policy.select(manifest,selection);
        send({type:'complete',data:{version:manifest.version,resources:entries.length,bytes:entries.reduce((n,e)=>n+e.bytes,0)}});
      }
      else if(type==='ELP_OFFLINE_DOWNLOAD'){
        if(typeof id!=='string'||!id)throw Error('Missing download ID');
        send({type:'complete',data:await download(selection,send,id,expectedVersion)});
      }
      else if(type==='ELP_OFFLINE_CANCEL'){
        const cancelled=!!currentDownload&&currentDownload.id===id&&!currentDownload.committing;
        if(cancelled)currentDownload.controller.abort();
        send({type:'complete',data:cancelled});
      }
      else if(type==='ELP_OFFLINE_REMOVE'){
        if(busy)throw Error('Download already running');
        busy=true;
        try{
          await (await caches.open(META)).delete(POINTER);
          for(const key of await caches.keys())if(key.startsWith(PACK))await caches.delete(key);
          send({type:'complete',data:null});
        }finally{busy=false;}
      }else throw Error('Unknown offline operation');
    }catch(error){send({type:'error',message:String(error.message||error)});}
  })());
});
async function remember(request,response){
  if(cacheable(response))try{await (await caches.open(RUNTIME)).put(request,response.clone());}catch{}
  return response;
}
async function saved(request){
  const pack=await active();
  if(pack){
    const cache=await caches.open(pack.name);
    const match=await cache.match(request);
    if(match)return match;
  }
  return (await caches.open(RUNTIME)).match(request);
}
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith('/api/')||['/sw.js','/offline-manifest.json','/offline-policy.js'].includes(url.pathname))return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{
      try{return await remember(req,await fetch(req));}
      catch{
        const exact=await saved(req);
        if(exact)return exact;
        const fallback=url.pathname==='/en'||url.pathname.startsWith('/en/')?OFFLINE_EN:OFFLINE;
        const runtime=await caches.open(RUNTIME);
        return await runtime.match(fallback)||await runtime.match(OFFLINE)||Response.error();
      }
    })());return;
  }
  if(!['script','style','image','font'].includes(req.destination))return;
  const fingerprinted=/[.-][a-f0-9]{8,}(?:\.[^/]+)+$/i.test(url.pathname);
  event.respondWith((async()=>{
    if(fingerprinted){const cached=await saved(req);if(cached)return cached;}
    try{return await remember(req,await fetch(req));}
    catch{return await saved(req)||Response.error();}
  })());
});
