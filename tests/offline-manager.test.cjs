const {test}=require('node:test');
const assert=require('node:assert/strict');
const {completeSelection,toggle,validSelection,percentage,formatSize}=require('./load-ts.cjs')('src/components/Offline/model.ts');
test('offline manager selection and progress',()=>{
  const s=completeSelection(['es']);
  assert.equal(s.groups.length,8);
  assert.ok(validSelection(s));
  assert.equal(validSelection({...s,languages:[]}),false);
  assert.deepEqual(toggle(['es'],'en',true),['es','en']);
  assert.deepEqual(toggle(['es','en'],'en',false),['es']);
  assert.equal(percentage({done:5,total:10,bytes:0,totalBytes:0}),50);
  assert.equal(percentage({done:11,total:10,bytes:0,totalBytes:0}),100);
  assert.equal(formatSize(1000000,'en'),'1 MB');
});

test('offline version, selection and quota helpers',()=>{
  const {updateAvailable,sameSelection,availableBytes}=require('./load-ts.cjs')('src/components/Offline/model.ts');
  assert.equal(updateAvailable({version:'old'},{version:'new'}),true);
  assert.equal(updateAvailable({version:'same'},{version:'same'}),false);
  assert.equal(updateAvailable(null,{version:'new'}),false);
  assert.ok(sameSelection({languages:['es','en'],groups:['tools','grammar']},{languages:['en','es'],groups:['grammar','tools']}));
  assert.equal(availableBytes(20,100),80);
  assert.equal(availableBytes(120,100),0);
  assert.equal(availableBytes(undefined,100),null);
});
