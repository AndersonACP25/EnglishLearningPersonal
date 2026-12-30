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

const {weeklyGoal, studyStats} = model;
const at = (day) => new Date(2026, 0, day, 12).getTime();
test('week starts Monday and combines study across lessons without counting visits', () => {
  const rows = [{days:{'2026-1-4':60000,'2026-1-5':30000,'2026-1-6':0}},
    {days:{'2026-1-5':30000,'2026-1-6':59999}}];
  const stats = studyStats(rows, at(6));
  assert.equal(stats.streak, 2);
  assert.equal(stats.best, 2);
  assert.equal(stats.elapsed, 119999);
  assert.equal(stats.today, 59999);
  assert.equal(studyStats(rows, at(7)).streak, 0);
  assert.equal(studyStats(rows, at(7)).best, 2);
  assert.equal(studyStats(rows, at(12)).elapsed, 0);
  assert.equal(studyStats([], at(6)).streak, 0);
});

test('preserves dated legacy totals and splits a study interval at New Year', () => {
  const data = new Map([['elp-activity-v1:a',JSON.stringify({
    last:at(0),day:'2025-12-31',today:59000,total:180000
  })]]);
  const storage = {getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v)};
  const midnight = new Date(2026,0,1).getTime();
  record(storage,'a',midnight + 60000,61000);
  const item = readActivity(storage,'a');
  const stats = studyStats([item],at(1));
  assert.equal(item.total,241000);
  assert.equal(stats.elapsed,120000);
  assert.equal(stats.streak,2);
  assert.equal(studyStats([item],at(0)).streak,1);
});

test('validates the stored weekly goal', () => {
  assert.equal(weeklyGoal(null),60);
  assert.equal(weeklyGoal('0'),60);
  assert.equal(weeklyGoal('bad'),60);
  assert.equal(weeklyGoal('120'),120);
});

test('a single 15-minute session counts as one day in both activity formats', () => {
  const now = new Date(2026, 0, 7, 12).getTime();
  const day = '2026-1-7';
  for (const days of [undefined, {[day]:900000}]) {
    const raw = JSON.stringify({last:now, total:900000, day, today:900000, days});
    const row = readActivity({getItem:()=>raw}, 'verb-tenses/63-conjugaciones');
    const stats = studyStats([row], now);
    assert.equal(stats.streak, 1);
    assert.equal(stats.today, 900000);
    assert.equal(stats.elapsed, 900000);
    assert.equal(stats.week[2], 900000);
  }
});

test('streaks survive compilation without native iterable spread', () => {
  // Exercise the array-only spread transform that the modern Node target skips.
  const compiled = {};
  new Function('exports', ts.transpileModule(source, {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES5, downlevelIteration: false}
  }).outputText)(compiled);
  const stats = compiled.studyStats([
    {days: {'2026-1-7': 900000, '2026-1-5': 60000}},
    {days: {'2026-1-6': 60000}}
  ], new Date(2026, 0, 7, 12).getTime());
  assert.equal(stats.elapsed, 1020000);
  assert.equal(stats.streak, 3);
  assert.equal(stats.best, 3);
});
