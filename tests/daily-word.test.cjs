const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
function load(name) {
  const source = fs.readFileSync('src/components/DailyWord/' + name + '.ts', 'utf8');
  const api = {};
  new Function('exports', ts.transpileModule(source, {
    compilerOptions:{module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2020}
  }).outputText)(api);
  return api;
}
const {wordForDay, localDateKey, choices} = load('daily');
const {examples} = load('examples');
test('local dates change at midnight including leap day', () => {
  const key = localDateKey(new Date(2028,1,28,23,59));
  assert.equal(localDateKey(new Date(2028,1,29)), key+1);
  assert.equal(localDateKey(new Date(2028,2,1)), key+2);
});
test('full daily cycle has bilingual examples and three unique options', async () => {
  const plugin = require('../plugins/flashcards')({siteDir:process.cwd()});
  const {words} = await plugin.loadContent();
  const seen = new Set();
  for (let day=0;day<words.length;day++) {
    const card = wordForDay(words,day);
    seen.add(card.id);
    assert.ok(examples[card.id]);
    assert.match(card.example, new RegExp('\\b'+card.english+'\\b','i'));
    const options=choices(words,day);
    assert.ok(options.includes(card));
    assert.equal(new Set(options.map(o=>o.english)).size,3);
  }
  assert.equal(seen.size,words.length);
});
