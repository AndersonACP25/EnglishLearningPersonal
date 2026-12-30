const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const source = require('node:fs').readFileSync('src/components/Progress/model.ts', 'utf8');
const model = {};
new Function('exports', ts.transpileModule(source, {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}
}).outputText)(model);
const {saveStatus, readEntries, summarize, prefix} = model;
const lessons = [{id:'a'}, {id:'b'}, {id:'c'}];

test('progress counts only current lessons and resumes the last active one', () => {
  const entries = {a:{status:'active',updated:1}, b:{status:'active',updated:2},
    c:{status:'done',updated:3}, removed:{status:'done',updated:4}};
  assert.deepEqual(summarize(lessons, entries),
    {total:3, done:1, active:2, pending:0, percent:33, resume:lessons[1]});
  assert.equal(summarize(lessons, {}).pending, 3);
  assert.equal(summarize([], {}).percent, 0);
  assert.equal(summarize([lessons[2]], entries).percent, 100);
});

test('progress survives reload, ignores corrupt data and resets only the selected lesson', () => {
  const data = new Map([[prefix+'c','{'], [prefix+'b','{"status":"unknown","updated":1}'], ['elp-favorites-v1','[]']]);
  const storage = {getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v), removeItem:k=>data.delete(k)};
  saveStatus(storage,'a','active');
  assert.equal(readEntries(lessons,storage).entries.a.status,'active');
  saveStatus(storage,'a','done');
  const {entries,invalid} = readEntries(lessons,storage);
  assert.equal(invalid,true);
  assert.deepEqual(Object.keys(entries),['a']);
  assert.equal(entries.a.status,'done');
  saveStatus(storage,'a','pending');
  assert.deepEqual(readEntries(lessons,storage).entries,{});
  assert.equal(data.get('elp-favorites-v1'),'[]');
});
