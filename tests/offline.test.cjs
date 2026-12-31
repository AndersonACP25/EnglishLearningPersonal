const {test}=require('node:test');
const assert=require('node:assert/strict');
const {classify}=require('../scripts/generate-offline-manifest.cjs');
const policy=require('../static/offline-policy.js');
const entry=(url,lang,group)=>({url,lang,group,bytes:1,sha256:'a'.repeat(64)});
const manifest={schema:1,version:'b'.repeat(24),entries:[entry('/','es','common'),entry('/en/','en','common'),entry('/en/verb-tenses/present-simple/','en','verb-tenses'),entry('/en/fundamentals/numeros/','en','fundamentals'),entry('/assets/js/main.123.js','es','assets'),entry('/en/assets/js/main.456.js','en','assets')]};
test('offline inventory classifies emitted routes and assets',()=>{
  assert.deepEqual(classify('en/verb-tenses/present-simple/index.html'),{lang:'en',group:'verb-tenses',url:'/en/verb-tenses/present-simple/'});
  assert.deepEqual(classify('flashcards.html'),{lang:'es',group:'tools',url:'/flashcards'});
  assert.equal(classify('en/sw.js'),null);
  assert.equal(classify('assets/js/main.js.map'),null);
});
test('offline selection includes requested pages and all required locale assets',()=>{
  const selected=policy.select(manifest,{languages:['en'],groups:['verb-tenses']});
  assert.deepEqual(selected.map(x=>x.url),['/en/','/en/verb-tenses/present-simple/','/assets/js/main.123.js','/en/assets/js/main.456.js']);
  assert.deepEqual(policy.aliases('/en/verb-tenses/'),['/en/verb-tenses/','/en/verb-tenses']);
  assert.throws(()=>policy.select(manifest,{languages:['fr'],groups:['tools']}));
  assert.throws(()=>policy.validate({...manifest,entries:[entry('//evil.test/x','es','assets')]}));
  assert.throws(()=>policy.validate({...manifest,entries:[entry('/api/private','es','assets')]}));
});

test('professional English uses the actual public route',()=>{
  assert.deepEqual(classify('professional-english/index.html'),{lang:'es',group:'professional-english',url:'/professional-english/'});
  const m={...manifest,entries:[...manifest.entries,entry('/professional-english/','es','professional-english')]};
  assert.ok(policy.select(m,{languages:['es'],groups:['professional-english']}).some(e=>e.url==='/professional-english/'));
});

test('offline updates reuse only verified cached responses and fetch changed or missing resources',async()=>{
  const item=entry('/assets/js/main.123.js','es','assets');
  const validResponse={hash:item.sha256};
  const invalidResponse={hash:'old'};
  let requests=0;
  const signal=new AbortController().signal;
  const valid=async response=>response.hash===item.sha256;
  const fetch=async url=>{assert.equal(url,item.url);requests++;return validResponse;};
  assert.equal(await policy.reuseOrFetch(item,{match:async url=>{assert.equal(url,item.url);return validResponse;},valid,fetch,signal}),validResponse);
  assert.equal(requests,0);
  for(const match of [async()=>invalidResponse,async()=>undefined,async()=>{throw Error('cache');}]){
    assert.equal(await policy.reuseOrFetch(item,{match,valid,fetch,signal}),validResponse);
  }
  assert.equal(requests,3);
  await assert.rejects(policy.reuseOrFetch(item,{match:async()=>undefined,valid,fetch:async()=>invalidResponse,signal}),/Invalid resource/);
});
test('offline update cancellation prevents fallback network requests',async()=>{
  const controller=new AbortController();
  let requests=0;
  await assert.rejects(policy.reuseOrFetch(manifest.entries[0],{
    match:async()=>{controller.abort();return {cached:true};},
    valid:async()=>true,
    fetch:async()=>{requests++;},
    signal:controller.signal
  }),{name:'AbortError'});
  assert.equal(requests,0);
});
