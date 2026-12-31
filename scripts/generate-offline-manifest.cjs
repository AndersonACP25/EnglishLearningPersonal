const fs = require('node:fs/promises');
const path = require('node:path');
const {createHash} = require('node:crypto');
const groups = ['fundamentals','present-communication','pronunciation','verb-tenses','grammar','vocabulary','professional-english'];
const tools = ['buscar','flashcards','conjugaciones','ejercicios','favoritos','progreso','cuaderno','exportar','examenes','traductor','pronunciacion-audio'];
const excluded = new Set(['sw.js','offline-manifest.json','offline-policy.js','offline.html','offline-en.html']);
const assetPattern = /\.(?:js|css|json|svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|webmanifest)$/i;

async function walk(root, dir = root) {
  const result = [];
  for (const item of await fs.readdir(dir,{withFileTypes:true})) {
    const file = path.join(dir,item.name);
    if(item.isDirectory()) result.push(...await walk(root,file));
    else if(item.isFile()) result.push(path.relative(root,file).split(path.sep).join('/'));
  }
  return result.sort();
}
function classify(file){
  const lang = file.startsWith('en/')?'en':'es';
  const relative = lang==='en'?file.slice(3):file;
  if(excluded.has(relative)||relative==='404.html')return null;
  if(relative.endsWith('.html')){
    const route = relative==='index.html'?'':relative.replace(/(?:\/index)?\.html$/,'');
    const segment=route.split('/')[0];
    const group=groups.includes(segment)?segment:tools.includes(segment)?'tools':'common';
    const prefix=lang==='en'?'/en/':'/';
    const url=prefix+route+(relative.endsWith('/index.html')?'/':'');
    return {lang,group,url};
  }
  if(assetPattern.test(relative))return {lang,group:'assets',url:'/'+file};
  return null;
}
async function generate(root){
  const entries=[];
  const urls=new Set();
  for(const file of await walk(root)){
    const item=classify(file);
    if(!item)continue;
    if(urls.has(item.url))throw new Error('Duplicate offline URL: '+item.url);
    urls.add(item.url);
    const bytes=await fs.readFile(path.join(root,file));
    entries.push({...item,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});
  }
  for(const lang of ['es','en']){
    const prefix=lang==='en'?'/en':'';
    for(const route of ['/','/buscar','/flashcards','/conjugaciones','/ejercicios','/favoritos','/offline']){
      if(!entries.some(x=>x.lang===lang&&x.url.replace(/\/$/,'')===(prefix+route).replace(/\/$/,'')))throw new Error('Missing offline route: '+prefix+route);
    }
    for(const group of groups){
      if(!entries.some(x=>x.lang===lang&&x.group===group))throw new Error('Missing offline group: '+lang+'/'+group);
    }
  }
  const version=createHash('sha256').update(JSON.stringify(entries)).digest('hex').slice(0,24);
  const manifest={schema:1,version,entries};
  await fs.writeFile(path.join(root,'offline-manifest.json'),JSON.stringify(manifest)+'\n');
  console.log('Offline inventory:',version,entries.length,'resources',entries.reduce((n,x)=>n+x.bytes,0),'bytes');
  return manifest;
}
if(require.main===module)generate(path.resolve(process.argv[2]||'build')).catch(error=>{console.error(error);process.exitCode=1;});
module.exports={classify,generate};
