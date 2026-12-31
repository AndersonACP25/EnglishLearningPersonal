const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {report,directAssets} = require('../scripts/performance-report.cjs');

test('performance report measures physical build and actual offline selection without changing files',async()=>{
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'elp-perf-'));
  try {
    const entries=[
      {lang:'es',group:'assets',url:'/app.js',bytes:100},
      {lang:'en',group:'assets',url:'/en/app.js',bytes:80},
      {lang:'es',group:'fundamentals',url:'/lesson/',bytes:40},
      {lang:'en',group:'fundamentals',url:'/en/lesson/',bytes:50}
    ].map(e=>({...e,sha256:'a'.repeat(64)}));
    await fs.mkdir(path.join(root,'en'));
    await fs.writeFile(path.join(root,'app.js'),'x'.repeat(100));
    await fs.writeFile(path.join(root,'en/app.js'),'y'.repeat(80));
    const manifest=JSON.stringify({schema:1,version:'b'.repeat(24),entries});
    await fs.writeFile(path.join(root,'offline-manifest.json'),manifest);
    const result=await report(root);
    assert.equal(result.totalFiles,3);
    assert.equal(result.totalBytes,180+Buffer.byteLength(manifest));
    assert.equal(result.types['.js'].bytes,180);
    assert.equal(result.types['.js'].gzipFiles,2);
    assert.ok(result.types['.js'].gzipBytes<180);
    assert.deepEqual(result.offline.map(x=>x.bytes),[140,230,270]);
    assert.deepEqual(result.offline.map(x=>x.resources),[2,3,4]);
    assert.equal(await fs.readFile(path.join(root,'offline-manifest.json'),'utf8'),manifest);
  }finally{await fs.rm(root,{recursive:true,force:true});}
});

test('direct route assets include local scripts and styles only, without duplicates',()=>{
  const html='<script src="/assets/main.js"></script><script src="/assets/main.js?v=1"></script><script src="https://third.example/a.js"></script><link rel="stylesheet" href="../assets/theme.css"><link rel="icon" href="/icon.png"><link rel="preload" href="/later.js">';
  assert.deepEqual(directAssets(html,'/en/buscar/'),['assets/main.js','en/assets/theme.css']);
});
