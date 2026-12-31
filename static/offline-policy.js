/* Shared pure policy: loaded by the classic service worker and Node CORE tests. */
(function(root){
  const groups=['fundamentals','present-communication','pronunciation','verb-tenses','grammar','vocabulary','professional-english','tools','common','assets'];
  function validEntry(e){
    return !!e && ['es','en'].includes(e.lang) && groups.includes(e.group) &&
      typeof e.url==='string' && /^\/(?!\/)[^?#\\]+$|^\/$/.test(e.url) &&
      !e.url.split('/').some(p=>p==='.'||p==='..') && !/(?:%|\/api\/|\/sw\.js$|\/offline-manifest\.json$)/i.test(e.url) &&
      Number.isSafeInteger(e.bytes) && e.bytes>=0 && /^[a-f0-9]{64}$/.test(e.sha256);
  }
  function validate(m){
    if(!m||m.schema!==1||!/^[a-f0-9]{24}$/.test(m.version)||!Array.isArray(m.entries)||!m.entries.length||m.entries.length>20000||!m.entries.every(validEntry)||new Set(m.entries.map(e=>e.url)).size!==m.entries.length)throw Error('Invalid offline manifest');
    return m;
  }
  function select(m,selection){
    validate(m);
    const langs=selection?.languages;
    const chosen=selection?.groups;
    if(!Array.isArray(langs)||!langs.length||langs.some(x=>!['es','en'].includes(x))||!Array.isArray(chosen)||!chosen.length||chosen.some(x=>!groups.slice(0,8).includes(x)))throw Error('Invalid offline selection');
    // All JS chunks per selected locale are required for safe Docusaurus navigation.
    // Include root assets even for English because shared static files use root URLs.
    return m.entries.filter(e=>(langs.includes(e.lang)&&(chosen.includes(e.group)||['common','assets'].includes(e.group)))||(e.lang==='es'&&e.group==='assets'));
  }
  function aliases(url){
    if(url==='/'||url==='/en/')return url==='/en/'?['/en/','/en']:['/'];
    if(/\.[a-z0-9]+$/i.test(url))return [url];
    return [...new Set([url,url.replace(/\/$/,''),url.replace(/\/$/,'')+'/'])];
  }
  // Reuse only a verified response for the exact resource URL. A failed cache
  // read or digest is a cache miss, never permission to bypass verification.
  async function reuseOrFetch(entry,{match,valid,fetch,signal}){
    signal.throwIfAborted();
    let cached;
    try{
      cached=await match(entry.url);
      if(cached&&await valid(cached)){
        signal.throwIfAborted();
        return cached;
      }
    }catch{}
    signal.throwIfAborted();
    const response=await fetch(entry.url);
    if(!await valid(response))throw Error('Invalid resource: '+entry.url);
    signal.throwIfAborted();
    return response;
  }
  const api={validate,select,aliases,reuseOrFetch};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.ELPOffline=api;
})(typeof self!=='undefined'?self:globalThis);
