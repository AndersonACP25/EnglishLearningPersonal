const fs = require('node:fs');
const path = require('node:path');

function row(name, report) {
  if(report.runtimeError)throw Error(name+': '+report.runtimeError.message);
  const score = key => {
    const value=report.categories?.[key]?.score;
    return typeof value==='number'?Math.round(value*100):'—';
  };
  const metric = (key, unit, divisor=1) => {
    const value=report.audits?.[key]?.numericValue;
    return typeof value==='number'?(value/divisor).toFixed(unit==='CLS'?3:2)+(unit==='CLS'?'':' '+unit):'—';
  };
  return [name,score('performance'),score('accessibility'),score('best-practices'),score('seo'),metric('largest-contentful-paint','s',1000),metric('cumulative-layout-shift','CLS'),metric('total-blocking-time','ms'),metric('first-contentful-paint','s',1000)];
}
function median(values){
  if(!values.length||values.some(value=>!Number.isFinite(value)))throw Error('Invalid Lighthouse metric samples');
  const sorted=values.slice().sort((a,b)=>a-b);
  const middle=Math.floor(sorted.length/2);
  return sorted.length%2?sorted[middle]:(sorted[middle-1]+sorted[middle])/2;
}
function safe(value){return String(value??'—').replace(/[\r\n|]/g,' ').slice(0,240);}
// Lighthouse 13 insights may nest nodes inside table/list rows or sub-items.
function collectNodes(value,results=[]){
  if(!value||typeof value!=='object')return results;
  if(value.type==='node' || (typeof value.selector==='string' && typeof value.snippet==='string')){
    const label=value.selector||value.snippet;
    if(typeof label==='string'&&!results.includes(label))results.push(label);
  }
  for(const child of Object.values(value))if(child&&typeof child==='object')collectNodes(child,results);
  return results;
}
function observedMetric(report,key){
  const metric=report.audits?.metrics?.details?.items?.[0]?.[key];
  return Number.isFinite(metric)?metric:null;
}
function lcpDetails(report){
  const audits=report.audits||{};
  const relevant=['largest-contentful-paint-element','lcp-breakdown-insight','lcp-discovery-insight'];
  const snippets=collectNodes(relevant.map(key=>audits[key]?.details));
  const observedLcp=observedMetric(report,'observedLargestContentfulPaint');
  const observedFcp=observedMetric(report,'observedFirstContentfulPaint');
  const requests=(audits['network-requests']?.details?.items||[])
    .filter(item=>typeof item.url==='string'&&Number.isFinite(item.networkEndTime)&&Number.isFinite(item.networkRequestTime))
    .map(item=>({url:item.url,duration:item.networkEndTime-item.networkRequestTime}))
    .filter(item=>item.duration>=0).sort((a,b)=>b.duration-a.duration).slice(0,3);
  const blocking=Array.from(new Set(['render-blocking-insight','render-blocking-resources'].flatMap(key=>{
    const details=audits[key]?.details;
    const urls=[];
    function visit(value){
      if(!value||typeof value!=='object')return;
      if(typeof value.url==='string')urls.push(value.url);
      for(const child of Object.values(value))if(child&&typeof child==='object')visit(child);
    }
    visit(details);
    return urls;
  }))).slice(0,3);
  return {snippets,observedLcp,observedFcp,requests,blocking,throttling:report.configSettings?.throttlingMethod};
}
function diagnostics(name,report){
  const audits=report.audits||{};
  const values=key=>audits[key]?.numericValue;
  const items=key=>audits[key]?.details?.items||[];
  const score=report.categories?.performance?.score;
  if(!Number.isFinite(score)||!Number.isFinite(values('largest-contentful-paint'))||!Number.isFinite(values('total-blocking-time')))throw Error(name+': missing performance metrics');
  if(report.runtimeError)throw Error(name+': '+report.runtimeError.message);
  const boot=items('bootup-time').filter(item=>Number.isFinite(item.total)).sort((a,b)=>b.total-a.total).slice(0,3);
  const tasks=items('mainthread-work-breakdown').filter(item=>Number.isFinite(item.duration)).sort((a,b)=>b.duration-a.duration).slice(0,3);
  // Lighthouse audit details vary by version. Keep the original JSON; only
  // summarize recognizable fields and do not fabricate an LCP element.
  const detail=lcpDetails(report);
  return {name,score:score*100,lcp:values('largest-contentful-paint'),tbt:values('total-blocking-time'),fcp:values('first-contentful-paint'),boot,tasks,...detail,version:report.lighthouseVersion,benchmark:report.environment?.benchmarkIndex};
}
function repeatedSummary(directory){
  const lines=['','## Lighthouse · repetición móvil (3 muestras por ruta)','','| Ruta | Scores individuales | Mediana | LCP mediana (rango) | TBT mediana (rango) |','| --- | --- | ---: | ---: | ---: |'];
  const all=[];
  const range=(values,divisor,unit)=> (median(values)/divisor).toFixed(2)+' '+unit+' ('+(Math.min(...values)/divisor).toFixed(2)+'–'+(Math.max(...values)/divisor).toFixed(2)+')';
  for(const route of ['home','lesson','english']){
    const samples=['','-2','-3'].map(suffix=>{
      const name='mobile-'+route+suffix;
      return diagnostics(name,JSON.parse(fs.readFileSync(path.join(directory,name+'.json'),'utf8')));
    });
    const scores=samples.map(s=>s.score);
    const lcp=samples.map(s=>s.lcp),tbt=samples.map(s=>s.tbt);
    lines.push('| '+route+' | '+scores.map(Math.round).join(' / ')+' | '+Math.round(median(scores))+' | '+range(lcp,1000,'s')+' | '+range(tbt,1,'ms')+' |');
    all.push(...samples);
  }
  lines.push('','### Diagnóstico de cada muestra','','| Muestra | Benchmark CPU | LCP: elemento si disponible | JS: mayor coste (ms) | Hilo principal (ms) |','| --- | ---: | --- | --- | --- |');
  for(const s of all)lines.push('| '+s.name+' | '+safe(s.benchmark)+' | '+safe(s.snippets[0])+' | '+safe(s.boot.map(x=>x.url+' '+Math.round(x.total)).join('; ')||'—')+' | '+safe(s.tasks.map(x=>(x.groupLabel||x.group)+' '+Math.round(x.duration)).join('; ')||'—')+' |');
  lines.push('','### LCP observado frente a estimado','','| Muestra | Método | FCP observado / estimado (ms) | LCP observado / estimado (ms) | Recursos lentos observados (ms) | Bloqueantes |','| --- | --- | --- | --- | --- | --- |');
  const ms=value=>Number.isFinite(value)?value.toFixed(1):'—';
  for(const s of all)lines.push('| '+s.name+' | '+safe(s.throttling)+' | '+ms(s.observedFcp)+' / '+ms(s.fcp)+' | '+ms(s.observedLcp)+' / '+ms(s.lcp)+' | '+safe(s.requests.map(x=>x.url+' '+ms(x.duration)).join('; ')||'—')+' | '+safe(s.blocking.join('; ')||'—')+' |');
  lines.push('','Los valores observados corresponden a la navegación de Lighthouse; los estimados dependen de su método de throttling. No son mediciones de campo.','');
  lines.push('','Se conservan las nueve muestras móviles repetidas en JSON (además de búsqueda y cuatro escritorio). Medianas y rangos son diagnósticos del mismo build/runner, no datos de campo. El benchmark CPU ayuda a detectar variación del entorno; no demuestra causalidad. Los detalles ausentes se muestran como —.','');
  return lines.join('\n');
}
function summary(directory,repeated=false){
  const files=fs.readdirSync(directory).filter(name=>/^(mobile|desktop)-(home|search|lesson|english)\.json$/.test(name)).sort();
  if(files.length!==8)throw Error('Expected 8 Lighthouse reports, found '+files.length);
  const rows=files.map(name=>row(name.replace(/\.json$/,''),JSON.parse(fs.readFileSync(path.join(directory,name),'utf8'))));
  return ['## Lighthouse · mediciones de laboratorio','','| Perfil/ruta | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT | FCP |','| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',...rows.map(values=>'| '+values.join(' | ')+' |'),'','Tabla base: primera ejecución por ruta/perfil, sin umbrales de puntuación. TBT no equivale a INP; los datos no representan usuarios reales.',''].join('\n')+(repeated?repeatedSummary(directory):'');
}
if(require.main===module){try{console.log(summary(process.argv[2],process.argv.includes('--repeated')));}catch(error){console.error(error);process.exitCode=1;}}
module.exports={row,summary,median,diagnostics,repeatedSummary,lcpDetails};
