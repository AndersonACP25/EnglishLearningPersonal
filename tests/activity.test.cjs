const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const source = require('node:fs').readFileSync('src/components/Progress/activity.ts', 'utf8');
const model = {};
new Function('exports', ts.transpileModule(source, {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}
}).outputText)(model);
const {record, readActivity, studyClock, duration} = model;

test('pauses on blur, avoids duplicate flushes and excludes idle time', () => {
  let sum = 0;
  const clock = studyClock((_, ms) => { sum += ms; });
  clock.interact(0);
  clock.flush(15000);
  clock.pause(20000);
  clock.pause(40000);
  assert.equal(sum, 20000);
  clock.interact(50000);
  clock.flush(300000);
  clock.interact(400000);
  clock.pause(405000);
  assert.equal(sum, 145000);
  assert.equal(duration(sum), '00:02:25');
  assert.equal(duration(360001000), '100:00:01');
});

test('interaction extends the window without double counting', () => {
  const chunks = [];
  const clock = studyClock((_, ms) => chunks.push(ms));
  clock.interact(0);
  clock.interact(100000);
  clock.interact(400000);
  clock.pause(410000);
  assert.deepEqual(chunks, [220000, 10000]);
});

test('local midnight splits the daily subtotal without losing cumulative time', () => {
  const data = new Map();
  const storage = {getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v)};
  const midnight = new Date(2026, 10, 1).getTime();
  record(storage,'a',midnight - 1000,5000);
  record(storage,'a',midnight + 2000,3000);
  record(storage,'a',midnight + 3000,0);
  const item = readActivity(storage,'a');
  assert.equal(item.total,8000);
  assert.equal(item.today,2000);
  assert.equal(item.last,midnight+3000);
  assert.equal(readActivity(storage,'b'),null);
  assert.throws(()=>readActivity({getItem:()=>'{"total":-1}'},'a'));
});
