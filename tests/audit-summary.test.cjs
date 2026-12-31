const {test}=require('node:test');
const assert=require('node:assert/strict');
const {summarize}=require('../scripts/audit-summary.cjs');
test('audit summary separates direct advisory roots from propagated entries',()=>{
  const report={auditReportVersion:2,metadata:{vulnerabilities:{info:0,low:0,moderate:1,high:1,critical:0,total:2}},vulnerabilities:{parent:{severity:'moderate',via:['root']},root:{severity:'high',via:[{url:'https://example.test/advisory'},{url:'https://example.test/advisory'}],fixAvailable:false,nodes:['node_modules/root']}}};
  const result=summarize(report);
  assert.equal(result.counts.total,2);
  assert.equal(result.roots.length,1);
  assert.equal(result.advisoryCount,1);
  assert.equal(result.roots[0].fixAvailable,false);
  assert.throws(()=>summarize({error:{code:'EAUDIT'}}),/Invalid/);
  assert.throws(()=>summarize({...report,metadata:{vulnerabilities:{}}}),/Invalid audit counts/);
});
