const {test}=require('node:test');
const assert=require('node:assert/strict');
const {row}=require('../scripts/lighthouse-summary.cjs');
test('Lighthouse summary distinguishes lab metrics, scores and missing data',()=>{
  const result=row('mobile-home',{categories:{performance:{score:.92},accessibility:{score:1}},audits:{'largest-contentful-paint':{numericValue:2250},'cumulative-layout-shift':{numericValue:.01234},'total-blocking-time':{numericValue:85}}});
  assert.deepEqual(result,['mobile-home',92,100,'—','—','2.25 s','0.012','85.00 ms','—']);
  assert.throws(()=>row('desktop-home',{runtimeError:{message:'Navigation failed'}}),/Navigation failed/);
});
