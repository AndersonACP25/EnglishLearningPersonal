const fs = require('node:fs/promises');
const path = require('node:path');
const {gzipSync} = require('node:zlib');
const {select} = require('../static/offline-policy.js');

async function walk(root, directory = root) {
  const files = [];
  for (const entry of await fs.readdir(directory, {withFileTypes:true})) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(root, absolute));
    else if (entry.isFile()) files.push(path.relative(root, absolute).split(path.sep).join('/'));
  }
  return files.sort();
}

async function report(root) {
  const manifest = JSON.parse(await fs.readFile(path.join(root,'offline-manifest.json'),'utf8'));
  const types = {};
  const largest = [];
  let totalBytes = 0;
  let totalFiles = 0;
  for (const file of await walk(root)) {
    const ext = path.extname(file).toLowerCase() || '(none)';
    const data = await fs.readFile(path.join(root,file));
    const gzipBytes = ['.html','.js','.css','.json','.svg'].includes(ext) ? gzipSync(data).length : null;
    const row = types[ext] ??= {files:0,bytes:0,gzipBytes:0,gzipFiles:0};
    row.files++;
    row.bytes += data.length;
    if (gzipBytes !== null) {row.gzipBytes += gzipBytes;row.gzipFiles++;}
    totalBytes += data.length;
    totalFiles++;
    largest.push({file,bytes:data.length,gzipBytes});
  }
  const groups = ['fundamentals','present-communication','pronunciation','verb-tenses','grammar','vocabulary','professional-english','tools'];
  const offline = [['es'],['en'],['es','en']].map(languages=>{
    const entries = select(manifest,{languages,groups});
    return {languages,resources:entries.length,bytes:entries.reduce((sum,e)=>sum+e.bytes,0)};
  });
  return {schema:1,totalFiles,totalBytes,types,largest:largest.sort((a,b)=>b.bytes-a.bytes||a.file.localeCompare(b.file)).slice(0,20),offline};
}

async function main(){
  const args = process.argv.slice(2);
  const option = name => {const i=args.indexOf(name);return i<0?undefined:args[i+1];};
  const result = await report(path.resolve(option('--build')||'build'));
  console.log(JSON.stringify(result,null,2));
  const output = option('--output');
  if(output) await fs.writeFile(path.resolve(output),JSON.stringify(result,null,2)+'\n');
}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1;});
module.exports={report};
