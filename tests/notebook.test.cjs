const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const source = require('node:fs').readFileSync('src/components/Notebook/store.ts', 'utf8');
const api = {};
new Function('exports', ts.transpileModule(source, {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}
}).outputText)(api);
const {prefix, writeNote, readNote} = api;
function local() {
  const data = new Map();
  return {getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v), removeItem:k=>data.delete(k)};
}

test('notes preserve line breaks, ignore blank drafts and delete only the selected note', () => {
  const store = local();
  const note = writeNote(store,'a',null,'I study\nEstudio');
  assert.equal(readNote(store,'a').text,'I study\nEstudio');
  writeNote(store,'b',null,'Hello');
  writeNote(store,'a',note,'  ');
  assert.deepEqual(readNote(store,'a'),note);
  writeNote(store,'a',note,null);
  assert.equal(readNote(store,'a'),null);
  assert.equal(readNote(store,'b').text,'Hello');
});

test('stale editors cannot overwrite or delete a changed note', () => {
  const store = local();
  const first = writeNote(store,'a',null,'before');
  const next = writeNote(store,'a',first,'after');
  assert.equal(writeNote(store,'a',first,'stale'),'conflict');
  assert.equal(writeNote(store,'a',first,null),'conflict');
  assert.deepEqual(readNote(store,'a'),next);
});

test('corrupt data and quota errors do not masquerade as successful saves', () => {
  const store = local();
  store.setItem(prefix+'a','{');
  assert.throws(()=>writeNote(store,'a',null,'new'));
  assert.equal(store.getItem(prefix+'a'),'{');
  store.setItem=()=>{throw new Error('quota');};
  assert.throws(()=>writeNote(store,'b',null,'new'),/quota/);
});
