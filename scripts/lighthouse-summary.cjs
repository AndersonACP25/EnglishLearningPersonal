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
function summary(directory){
  const files=fs.readdirSync(directory).filter(name=>/^(mobile|desktop)-(home|search|lesson|english)\.json$/.test(name)).sort();
  if(files.length!==8)throw Error('Expected 8 Lighthouse reports, found '+files.length);
  const rows=files.map(name=>row(name.replace(/\.json$/,''),JSON.parse(fs.readFileSync(path.join(directory,name),'utf8'))));
  return ['## Lighthouse · mediciones de laboratorio','','| Perfil/ruta | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT | FCP |','| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',...rows.map(values=>'| '+values.join(' | ')+' |'),'','Una ejecución por ruta/perfil, sin umbrales de puntuación. TBT no equivale a INP; los datos no representan usuarios reales.',''].join('\n');
}
if(require.main===module){try{console.log(summary(process.argv[2]));}catch(error){console.error(error);process.exitCode=1;}}
module.exports={row,summary};
