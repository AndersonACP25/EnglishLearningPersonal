const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const path = require('node:path');

function load(file) {
  const source = require('node:fs').readFileSync(file + '.ts', 'utf8');
  const api = {};
  const js = ts.transpileModule(source, {
    compilerOptions: {module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2020}
  }).outputText;
  new Function('exports','require',js)(api, name=>load(path.resolve(path.dirname(file),name)));
  return api;
}
const {exportBackup, previewBackup, applyBackup} = load('src/components/Backup/backup');
const lessons = [{id:'a',title:'A'}, {id:'b',title:'B'}];
function local() {
  const data = new Map();
  return {getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v), removeItem:k=>data.delete(k)};
}
const note = 'elp-notes-v1:a';
function sample() {
  const storage = local();
  storage.setItem(note, JSON.stringify({text:'Aquí\nHello',updated:2}));
  storage.setItem('elp-progress-v1:a',JSON.stringify({status:'done',updated:4}));
  storage.setItem('elp-weekly-goal-v1','90');
  storage.setItem('elp-activity-v1:b',JSON.stringify({last:100,total:90,today:70,day:'2026-1-1'}));
  storage.setItem('other','private');
  return exportBackup(storage, lessons);
}

test('round trip includes study records only, upgrades legacy activity and is idempotent',()=>{
  const data = sample();
  assert.ok(!data.includes('private'));
  const dest = local();
  const preview = previewBackup(data,dest,lessons);
  assert.equal(preview.changes.length,4);
  assert.equal(dest.getItem(note),null);
  assert.equal(applyBackup(dest,preview.changes),'saved');
  assert.equal(previewBackup(data,dest,lessons).identical,4);
  assert.equal(JSON.parse(dest.getItem(note)).text,'Aquí\nHello');
  assert.equal(JSON.parse(dest.getItem('elp-activity-v1:b')).days['2026-1-1'],70);
});

test('reject malformed, duplicate, foreign and incompatible backup records before writing',()=>{
  const dest = local();
  for(const mutate of [
    data=>data.version=2, data=>data.records.push(data.records[0]),
    data=>data.records[0].key='other', data=>data.records[0].value=-1,
    data=>data.records.find(r=>r.key===note).value.text=42,
    data=>data.records.find(r=>r.key.startsWith('elp-activity')).value.days={'2026-2-31':70}
  ]){
    const data=JSON.parse(sample());
    mutate(data);
    assert.throws(()=>previewBackup(JSON.stringify(data),dest,lessons));
  }
  assert.throws(()=>previewBackup('{',dest,lessons));
  assert.equal(dest.getItem(note),null);
});

test('protect changes after preview and roll back earlier writes on quota failure',()=>{
  const dest = local();
  const preview=previewBackup(sample(),dest,lessons);
  dest.setItem(note,'local');
  assert.equal(applyBackup(dest,preview.changes),'stale');
  assert.equal(dest.getItem(note),'local');
  const retry=previewBackup(sample(),dest,lessons);
  const put=dest.setItem;
  dest.setItem=(k,v)=>{if(k==='elp-activity-v1:b') throw new Error('quota'); put(k,v);};
  assert.equal(applyBackup(dest,retry.changes),'failed');
  assert.equal(dest.getItem(note),'local');
  assert.equal(dest.getItem('elp-weekly-goal-v1'),null);
  assert.equal(dest.getItem('elp-progress-v1:a'),null);
});

test('manual sync replaces only chosen conflicts and preserves local-only data', () => {
  const {selectedChanges} = load('src/components/Backup/backup');
  const dest = local();
  const progress = 'elp-progress-v1:a';
  const old = JSON.stringify({status:'active',updated:8});
  dest.setItem(progress, old);
  dest.setItem(note, JSON.stringify({text:'PC',updated:1}));
  dest.setItem('elp-notes-v1:b', JSON.stringify({text:'Solo local',updated:3}));
  const {changes} = previewBackup(sample(), dest, lessons);
  assert.equal(selectedChanges(changes, new Set()).length, 2);
  const selected = selectedChanges(changes, new Set([note]));
  assert.equal(selected.length, 3);
  assert.equal(applyBackup(dest, selected), 'saved');
  assert.equal(dest.getItem(progress), old);
  assert.equal(JSON.parse(dest.getItem(note)).text, 'Aquí\nHello');
  assert.equal(JSON.parse(dest.getItem('elp-notes-v1:b')).text, 'Solo local');
  assert.equal(dest.getItem('elp-weekly-goal-v1'), '90');
  assert.equal(selectedChanges(previewBackup(sample(),dest,lessons).changes, new Set([note])).length, 0);
});

test('backup transfers validated block scores without inventing attempts', () => {
  const catalog = [{id:'a',title:'A',category:'grammar'}];
  const src = local(), dst = local();
  const key = 'elp-exam-best-v1:grammar';
  src.setItem(key,'4');
  src.setItem('elp-exam-history-v1:grammar','[{"at":1,"points":4}]');
  const data = exportBackup(src,catalog);
  assert.deepEqual(JSON.parse(data).records,[{key,value:4}]);
  const plan = previewBackup(data,dst,catalog);
  assert.equal(applyBackup(dst,plan.changes),'saved');
  assert.equal(dst.getItem(key),'4');
  assert.equal(dst.getItem('elp-exam-history-v1:grammar'),null);
  for (const value of [-1,2.5,6,'4',false]) {
    const invalid = {...JSON.parse(data),records:[{key,value}]};
    assert.throws(()=>previewBackup(JSON.stringify(invalid),dst,catalog));
  }
});
