const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readHighlights,updateHighlights,locate,overlaps}=require('./load-ts.cjs')('src/components/Highlights/model.ts');
const sample={id:'one',start:0,end:5,quote:'hello',color:'yellow'};
test('highlight storage isolates documents and rejects invalid records',()=>{
  let raw=updateHighlights(null,'/lesson',[sample]);
  raw=updateHighlights(raw,'/en/lesson',[{...sample,color:'blue'}]);
  assert.deepEqual(readHighlights(raw,'/lesson'),[sample]);
  assert.equal(readHighlights(raw,'/en/lesson')[0].color,'blue');
  assert.deepEqual(readHighlights('{broken','/lesson'),[]);
  assert.deepEqual(readHighlights(JSON.stringify({'/lesson':[{...sample,end:99}]}),'/lesson'),[]);
  assert.deepEqual(readHighlights(updateHighlights(raw,'/lesson',[]),'/lesson'),[]);
});
test('highlight anchors relocate uniquely and reject ambiguity',()=>{
  assert.deepEqual(locate('hello world',sample),{start:0,end:5});
  assert.deepEqual(locate('say hello',sample),{start:4,end:9});
  assert.equal(locate('say hello hello',sample),null);
  assert.equal(locate('goodbye',sample),null);
  assert.equal(overlaps(sample,{start:4,end:6}),true);
  assert.equal(overlaps(sample,{start:5,end:8}),false);
});
