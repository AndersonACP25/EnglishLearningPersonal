const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const source = require('node:fs').readFileSync('src/components/Exams/history.ts','utf8');
const api = {};
new Function('exports', ts.transpileModule(source, {
  compilerOptions:{module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2020}
}).outputText)(api);

test('reviews follow local calendar days across a year boundary', () => {
  const at = new Date(2026,11,31,23,59).getTime();
  for (const [points,day] of [[0,1],[3,1],[4,3],[5,7]]) {
    assert.equal(api.reviewDate({at,points}).getTime(), new Date(2027,0,day).getTime());
  }
});

test('only ten recent attempts survive per block while the best survives older attempts', () => {
  const data = new Map();
  const storage = {getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v)};
  api.recordAttempt(storage,'grammar',5,1);
  for(let n=2;n<=15;n++) api.recordAttempt(storage,'grammar',2,n);
  api.recordAttempt(storage,'vocabulary',0,18);
  const history = api.readAttempts(data.get(api.historyPrefix+'grammar'));
  assert.equal(history.length,10);
  assert.deepEqual(history[0], {points:2,at:15});
  assert.equal(history[9].at,6);
  assert.equal(data.get(api.bestPrefix+'grammar'),'5');
  assert.equal(data.get(api.bestPrefix+'vocabulary'),'0');
  assert.deepEqual(api.readAttempts('{broken'),[]);
  assert.deepEqual(api.readAttempts('[null,{"at":2,"points":6}]'),[]);
});
