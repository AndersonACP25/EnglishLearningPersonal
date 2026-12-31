const {test}=require('node:test');
const assert=require('node:assert/strict');
const {row}=require('../scripts/lighthouse-summary.cjs');
test('Lighthouse summary distinguishes lab metrics, scores and missing data',()=>{
  const result=row('mobile-home',{categories:{performance:{score:.92},accessibility:{score:1}},audits:{'largest-contentful-paint':{numericValue:2250},'cumulative-layout-shift':{numericValue:.01234},'total-blocking-time':{numericValue:85}}});
  assert.deepEqual(result,['mobile-home',92,100,'—','—','2.25 s','0.012','85.00 ms','—']);
  assert.throws(()=>row('desktop-home',{runtimeError:{message:'Navigation failed'}}),/Navigation failed/);
});

const {median,diagnostics,repeatedSummary}=require('../scripts/lighthouse-summary.cjs');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
test('Lighthouse repeated diagnostics compute median and reject missing samples',()=>{
  assert.equal(median([49,100,74]),74);
  assert.equal(median([2,8]),5);
  assert.throws(()=>median([1,undefined]),/Invalid/);
  const report={categories:{performance:{score:.74}},audits:{'largest-contentful-paint':{numericValue:1500},'total-blocking-time':{numericValue:1389.99},'bootup-time':{details:{items:[{url:'a.js',total:10},{url:'b.js',total:50}]}}},environment:{benchmarkIndex:1000}};
  assert.equal(diagnostics('sample',report).boot[0].url,'b.js');
  assert.throws(()=>diagnostics('sample',{}),/missing performance metrics/);
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'elp-lighthouse-'));
  try{
    for(const route of ['home','lesson','english'])for(const suffix of ['','-2','-3'])fs.writeFileSync(path.join(dir,'mobile-'+route+suffix+'.json'),JSON.stringify(report));
    const result=repeatedSummary(dir);
    assert.match(result,/74 \/ 74 \/ 74/);
    assert.match(result,/1389\.99 ms/);
    fs.unlinkSync(path.join(dir,'mobile-home-3.json'));
    assert.throws(()=>repeatedSummary(dir),/ENOENT/);
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

const {lcpDetails}=require('../scripts/lighthouse-summary.cjs');
test('LCP diagnosis reads nested insight nodes and observed metrics without inventing missing values',()=>{
  const detail=lcpDetails({configSettings:{throttlingMethod:'simulate'},audits:{
    metrics:{details:{items:[{observedLargestContentfulPaint:482,observedFirstContentfulPaint:411}]}},
    'lcp-breakdown-insight':{details:{items:[{type:'table',items:[{node:{type:'node',selector:'main h1',snippet:'<h1>Learn English</h1>'}}]}]}},
    'network-requests':{details:{items:[{url:'slow.css',networkRequestTime:10,networkEndTime:160},{url:'fast.js',networkRequestTime:20,networkEndTime:40},{url:'unknown'}]}},
    'render-blocking-insight':{details:{items:[{items:[{url:'slow.css'}]}]}}
  }});
  assert.deepEqual(detail.snippets,['main h1']);
  assert.equal(detail.observedLcp,482);
  assert.equal(detail.observedFcp,411);
  assert.deepEqual(detail.requests.map(x=>x.duration),[150,20]);
  assert.deepEqual(detail.blocking,['slow.css']);
  assert.equal(detail.throttling,'simulate');
  assert.equal(lcpDetails({}).observedLcp,null);
  assert.deepEqual(lcpDetails({}).snippets,[]);
});
