const {test} = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const load = require('./load-ts.cjs');
const {buildVerbs, conjugate} = load('src/components/Conjugation/model.ts');
const {searchDocuments, readSearchIndex, resolveDocuments} = load('src/components/SearchPage/search.ts');
const {isCorrect, normalizeAnswer, summarize} = load('src/components/Exercises/evaluate.ts');
const {questions} = load('src/components/Exercises/questions.ts');
const flashcards = require('../plugins/flashcards');
const decks = () => flashcards({siteDir: path.resolve(__dirname,'..')}).loadContent();
const doc = (id,title,text,route='/'+id) => ({id,title,text,route});
function storage(initial={}) {
  const data=new Map(Object.entries(initial));
  return {getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,String(value))};
}
test('original decks retain 100 stable IDs each',async()=>{
  const {words,verbs}=await decks();
  for(const [prefix,cards] of [['word',words],['verb',verbs]]) {
    assert.equal(cards.length,100);
    assert.deepEqual(cards.map(c=>c.id),Array.from({length:100},(_,i)=>prefix+'-'+(i+1)));
    assert.ok(cards.every(c=>c.english && c.spanish && c.category));
  }
  assert.ok(verbs.every(c=>c.forms.length===3 && c.forms.every(Boolean)));
});
test('catalog has 118 unique verbs and correct spelling',async()=>{
  const verbs=buildVerbs((await decks()).verbs);
  assert.equal(verbs.length,118);
  assert.equal(new Set(verbs.map(v=>v.base)).size,118);
  for(const [base,third,ing] of [['cut','cuts','cutting'],['study','studies','studying'],['lie','lies','lying'],['panic','panics','panicking'],['stop','stops','stopping'],['open','opens','opening'],['have','has','having'],['go','goes','going'],['be','is','being'],['see','sees','seeing']]){
    const v=verbs.find(v=>v.base===base);
    assert.deepEqual([v.third,v.ing],[third,ing],base);
  }
});
test('twelve affirmative forms of write match independent examples',async()=>{
  const v=buildVerbs((await decks()).verbs).find(v=>v.base==='write');
  assert.deepEqual(conjugate(v,'She','affirmative'),[
    'She writes reports.','She is writing reports.','She has written reports.','She has been writing reports.',
    'She wrote reports.','She was writing reports.','She had written reports.','She had been writing reports.',
    'She will write reports.','She will be writing reports.','She will have written reports.','She will have been writing reports.'
  ]);
});
test('questions and negatives use correct auxiliary chains',async()=>{
  const v=buildVerbs((await decks()).verbs).find(v=>v.base==='write');
  assert.deepEqual(conjugate(v,'He','question'),[
    'Does he write reports?','Is he writing reports?','Has he written reports?','Has he been writing reports?',
    'Did he write reports?','Was he writing reports?','Had he written reports?','Had he been writing reports?',
    'Will he write reports?','Will he be writing reports?','Will he have written reports?','Will he have been writing reports?'
  ]);
  assert.deepEqual(conjugate(v,'They','negative'),[
    'They do not write reports.','They are not writing reports.','They have not written reports.','They have not been writing reports.',
    'They did not write reports.','They were not writing reports.','They had not written reports.','They had not been writing reports.',
    'They will not write reports.','They will not be writing reports.','They will not have written reports.','They will not have been writing reports.'
  ]);
});
test('be agrees with each pronoun',async()=>{
  const v=buildVerbs((await decks()).verbs).find(v=>v.base==='be');
  for(const [person,present,past] of [['I','Am','Was'],['You','Are','Were'],['He','Is','Was'],['She','Is','Was'],['It','Is','Was'],['We','Are','Were'],['They','Are','Were']]){
    const subject=person==='I'?'I':person.toLowerCase();
    const result=conjugate(v,person,'question');
    assert.equal(result[0],present+' '+subject+' careful?');
    assert.equal(result[4],past+' '+subject+' careful?');
  }
});
test('all catalog combinations produce twelve structurally complete sentences',async()=>{
  const verbs=buildVerbs((await decks()).verbs);
  for(const v of verbs)for(const person of ['I','You','He','She','It','We','They'])for(const kind of ['affirmative','negative','question']){
    const forms=conjugate(v,person,kind);
    assert.equal(forms.length,12);
    assert.ok(forms.every(s=>s.endsWith(kind==='question'?'?':'.')&&!/undefined|\bnull\b| {2,}/.test(s)));
  }
});
test('search ignores accents and case and prioritizes titles',()=>{
  const items=[doc('body','Otro tema','La pronunciación es importante.'),doc('title','Pronunciación','Sonidos')];
  assert.equal(searchDocuments(items,' PRONUNCIACION ')[0].doc.id,'title');
  assert.deepEqual(searchDocuments(items,'xyz'),[]);
  assert.deepEqual(searchDocuments(items,'   '),[]);
});
test('search accepts wrapped indexes and rejects malformed input',()=>{
  const d=doc('a','Title','Text');
  assert.deepEqual(readSearchIndex({default:JSON.stringify({documents:[d,null,{id:'bad'}]})}),[d]);
  assert.deepEqual(readSearchIndex('not json'),[]);
});
test('search resolves generated routes and preserves fallback slugs',()=>{
  const items=[doc('fundamentals/02-numeros','Numbers','Text'),doc('other','Other','Text','/custom')];
  assert.deepEqual(resolveDocuments(items,{default:{docs:[{id:'fundamentals/numeros',path:'/fundamentals/numeros'}]}}).map(d=>d.route),['/fundamentals/numeros','/custom']);
});
test('answers accept case, apostrophes, spaces and listed alternatives',()=>{
  const q=questions.find(q=>q.id==='t08');
  assert.ok(isCorrect(q,"  YOU DON’T HAVE TO ATTEND! "));
  assert.ok(isCorrect(q,'You do not have to attend'));
  assert.ok(!isCorrect(q,'You must not attend'));
  assert.ok(!isCorrect(q,' '));
});
test('numerical punctuation is preserved',()=>{
  assert.equal(normalizeAnswer(' 12.50. '),'12.50');
  assert.notEqual(normalizeAnswer('12.50'),normalizeAnswer('1250'));
  assert.notEqual(normalizeAnswer('1,000'),normalizeAnswer('1000'));
});
test('exercise bank has unique IDs and valid options',()=>{
  assert.equal(questions.length,28);
  assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
  for(const q of questions){
    assert.ok(q.answers.length && q.answers.every(a=>a.trim()));
    if(q.type==='choice')assert.ok(q.options.some(o=>isCorrect(q,o)));
  }
});
test('score handles empty and mixed attempts',()=>{
  assert.deepEqual(summarize([]),{correct:0,total:0,percentage:0});
  assert.deepEqual(summarize([true,false,true].map(correct=>({correct}))),{correct:2,total:3,percentage:67});
});
test('shuffle preserves contents and original input',()=>{
  const {shuffle}=load('src/utils/arrays.ts');
  const {plainEnglish}=load('src/utils/text.ts');
  const original=[1,2,3,4];
  assert.deepEqual(shuffle(original).sort(),original);
  assert.deepEqual(original,[1,2,3,4]);
  assert.equal(plainEnglish('write [rait]'),'write');
});
test('ratings persist and handle invalid entries or blocked storage',()=>{
  const {readRatings,saveRatings}=load('src/components/Flashcards/session.ts');
  const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  try{
    Object.defineProperty(globalThis,'localStorage',{configurable:true,value:storage({'elp-flashcards-v1':JSON.stringify({'word-1':'known','verb-2':'review','other':'known','word-3':'invalid'})})});
    assert.deepEqual(readRatings(),{'word-1':'known','verb-2':'review'});
    assert.ok(saveRatings({'word-4':'review'}));
    assert.deepEqual(readRatings(),{'word-4':'review'});
    Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}}});
    assert.deepEqual(readRatings(),{});
    assert.equal(saveRatings({}),false);
  }finally{if(old)Object.defineProperty(globalThis,'localStorage',old);else delete globalThis.localStorage;}
});
test('favorites canonicalize routes, persist toggles and notify listeners',()=>{
  const store=load('src/components/Favorites/store.ts');
  assert.deepEqual(store.readFavorites(),[]);
  const old=Object.getOwnPropertyDescriptor(globalThis,'window');
  const win=new EventTarget();
  win.localStorage=storage({'elp-favorites-v1':JSON.stringify([{id:'bad',kind:'lesson',title:'Bad',route:'//external.example'}])});
  Object.defineProperty(globalThis,'window',{configurable:true,value:win});
  try{
    assert.deepEqual(store.readFavorites(),[]);
    const item=store.lessonFavorite('Numbers','/numbers/?a=1#top');
    assert.equal(item.id,'lesson:/numbers');
    let notifications=0;
    const unsubscribe=store.subscribeFavorites(()=>notifications++);
    store.toggleFavorite(item);
    assert.deepEqual(store.readFavorites(),[item]);
    assert.deepEqual(JSON.parse(win.localStorage.getItem('elp-favorites-v1')),[item]);
    store.toggleFavorite(item);
    assert.deepEqual(store.readFavorites(),[]);
    assert.equal(notifications,2);
    unsubscribe();
  }finally{if(old)Object.defineProperty(globalThis,'window',old);else delete globalThis.window;}
});

// Contract between the generated index and the search route; exercise the real plugin.
test('search plugin supplies a synchronous generated JSON module and indexes real lessons',async()=>{
  const plugin=require('../plugins/local-search')({siteDir:path.resolve(__dirname,'..')});
  const content=await plugin.loadContent();
  let route, generated, sidebar;
  await plugin.contentLoaded({content,actions:{setGlobalData:data=>{sidebar=data;},createData:async(name,value)=>{generated=JSON.parse(value);return '/generated/'+name;},addRoute:value=>{route=value;}}});
  assert.equal(sidebar.lessonNumbers['/verb-tenses/past-simple'], '55');
  assert.equal(sidebar.lessonNumbers['/fundamentals/abecedario'], '01');
  assert.equal(sidebar.lessonNumbers['/vocabulary/age-groups'], '70');
  assert.equal(route.modules.indexData,'/generated/search-index.json');
  const docs=readSearchIndex(generated);
  assert.ok(docs.length>=70);
  assert.ok(searchDocuments(docs,'pronunciacion').length>0);
  assert.ok(searchDocuments(docs,'Present Simple').length>0);
  assert.ok(docs.some(d=>d.route==='/conjugaciones'));
});

test('normalization preserves letters and strips only combining accents',()=>{
  const {normalize}=load('src/components/SearchPage/search.ts');
  assert.equal(normalize('Present Simple'),'present simple');
  assert.equal(normalize('PRONUNCIACIÓN'),'pronunciacion');
  assert.equal(normalize('went'),'went');
  assert.equal(normalize('  QA Automation  '),'qa automation');
});

test('compact search index preserves display text, ranking and normalized fields after preparation',async()=>{
  const {prepareDocuments, normalize}=load('src/components/SearchPage/search.ts');
  const create=require('../plugins/local-search');
  const siteDir=path.resolve(__dirname,'..');
  for(const currentLocale of ['es','en']){
    const plugin=create({siteDir,i18n:{currentLocale}});
    const raw=await plugin.loadContent();
    let generated;
    await plugin.contentLoaded({content:raw,actions:{createData:async(name,body)=>{generated=body;return '/generated/'+name;},setGlobalData(){},addRoute(){}}});
    const index=JSON.parse(generated);
    assert.equal(index.version,4);
    const compact=readSearchIndex(index);
    assert.ok(compact.length>=70);
    assert.ok(compact.every(d=>!Object.hasOwn(d,'searchTitle')&&!Object.hasOwn(d,'searchText')));
    const prepared=prepareDocuments(compact);
    const legacy=compact.map(d=>({...d,searchTitle:normalize(d.title),searchText:normalize(d.text)}));
    assert.deepEqual(prepared,legacy);
    assert.ok(Buffer.byteLength(generated)<Buffer.byteLength(JSON.stringify({version:3,documents:legacy})));
    for(const query of ['  PRESENT   SIMPLE  ','pronunciacion','went','QA Automation','zzzzelpnoresultzzzz']){
      assert.deepEqual(searchDocuments(prepared,query),searchDocuments(legacy,query));
      const compactResults=searchDocuments(compact,query).map(({doc,score,excerpt})=>({id:doc.id,score,excerpt}));
      const preparedResults=searchDocuments(prepared,query).map(({doc,score,excerpt})=>({id:doc.id,score,excerpt}));
      assert.deepEqual(compactResults,preparedResults);
    }
    assert.ok(searchDocuments(prepared,'Present Simple').some(r=>r.doc.id.endsWith('51-present-simple')));
    assert.deepEqual(searchDocuments(prepared,'zzzzelpnoresultzzzz'),[]);
  }
});

test('category and native tag filters combine with query without mutating corpus',async()=>{
  const {filterDocuments}=load('src/components/SearchPage/search.ts');
  const corpus=await require('../plugins/local-search')({siteDir:path.resolve(__dirname,'..')}).loadContent();
  const total=corpus.length;
  const pronunciation=filterDocuments(corpus,'pronunciation','fonetica');
  assert.equal(pronunciation.length,2);
  assert.ok(pronunciation.every(d=>d.category==='pronunciation' && d.tags.some(t=>t.key==='fonetica')));
  assert.ok(searchDocuments(pronunciation,'pronunciacion').length>0);
  assert.deepEqual(filterDocuments(corpus,'grammar','fonetica'),[]);
  assert.equal(filterDocuments(corpus,'','').length,total);
});

test('all 70 numbered lessons have native taxonomy tags',async()=>{
  const corpus=await require('../plugins/local-search')({siteDir:path.resolve(__dirname,'..')}).loadContent();
  const lessons=corpus.filter(d=>/(?:^|\/)\d{2}-[^/]+$/.test(d.id));
  assert.equal(lessons.length,70);
  const {tags}=require('../plugins/local-search/taxonomy');
  const native=require('node:fs').readFileSync(path.resolve(__dirname,'../docs/tags.yml'),'utf8');
  for(const d of lessons){
    assert.doesNotMatch(d.title, /^\d+\s*·/, d.id);
    assert.ok(d.tags.length>=2,d.id);
    for(const t of d.tags){assert.equal(t.label,tags[t.key]);assert.ok(native.includes(t.key+':\n'),t.key);}
  }
  const {filterDocuments}=load('src/components/SearchPage/search.ts');
  const present=filterDocuments(corpus,'verb-tenses','presente');
  assert.equal(present.length,4);
  assert.ok(searchDocuments(present,'perfect').length>=2);
});

// Translation contract: native tag keys, URLs and search labels must stay aligned.
test('English taxonomy preserves all native tag keys and permalinks',()=>{
  const fs=require('node:fs');
  const read=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
  const parse=source=>Object.fromEntries([...source.matchAll(/^([a-z-]+):\n  label: ("[^"]+")\n  permalink: (\/[^\n]+)$/gm)].map(m=>[m[1],{label:JSON.parse(m[2]),permalink:m[3]}]));
  const es=parse(read('docs/tags.yml'));
  const en=parse(read('i18n/en/docusaurus-plugin-content-docs/current/tags.yml'));
  const messages=JSON.parse(read('i18n/en/code.json'));
  assert.equal(Object.keys(es).length,53);
  assert.deepEqual(Object.keys(en).sort(),Object.keys(es).sort());
  for(const key of Object.keys(es)){
    assert.equal(en[key].permalink,es[key].permalink,key);
    assert.equal(en[key].label,messages['taxonomy.tag.'+key].message,key);
  }
});
test('localized lesson favorites share the same canonical identity',()=>{
  const {lessonFavorite}=load('src/components/Favorites/store.ts');
  assert.deepEqual(lessonFavorite('Present Simple','/en/verb-tenses/present-simple/?q=1#top'),lessonFavorite('Present Simple','/verb-tenses/present-simple'));
  assert.equal(lessonFavorite('Home','/en/').id,'lesson:/');
});


test('localized search indexes English translations and falls back to the source without duplicate routes',async()=>{
  const siteDir=path.resolve(__dirname,'..');
  const create=require('../plugins/local-search');
  const [es,en]=await Promise.all([
    create({siteDir,i18n:{currentLocale:'es'}}).loadContent(),
    create({siteDir,i18n:{currentLocale:'en'}}).loadContent()
  ]);
  const alphabet=docs=>docs.find(d=>d.id==='fundamentals/01-abecedario');
  assert.match(alphabet(es).title,/Abecedario/);
  assert.match(alphabet(en).title,/The alphabet and letter sounds/);
  assert.equal(alphabet(en).route,alphabet(es).route);
  assert.deepEqual(alphabet(en).tags,alphabet(es).tags);
  assert.ok(searchDocuments(en,'The alphabet and letter sounds').some(r=>r.doc.id===alphabet(en).id));
  assert.deepEqual(en.map(d=>d.id),es.map(d=>d.id));
  assert.equal(new Set(en.map(d=>d.id)).size,en.length);
  // Fixture: force an absent localized file using a temporary content tree,
  // so this assertion remains valid as additional real lessons are translated.
  const fs=require('node:fs/promises');
  const os=require('node:os');
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'elp-i18n-'));
  try{
    await fs.mkdir(path.join(root,'docs'));
    await fs.writeFile(path.join(root,'docs','fallback.md'),'---\\ntitle: Original en español\\n---\\nContenido original.\\n'.replaceAll('\\n','\n'));
    const fallback=await create({siteDir:root,i18n:{currentLocale:'en'}}).loadContent();
    assert.equal(fallback.length,1);
    assert.equal(fallback[0].title,'Original en español');
    assert.equal(fallback[0].text,'Contenido original.');
  }finally{await fs.rm(root,{recursive:true,force:true});}
});
