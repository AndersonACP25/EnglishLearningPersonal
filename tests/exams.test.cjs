const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const source = require('node:fs').readFileSync('src/components/Exams/bank.ts','utf8');
const api = {};
new Function('exports', ts.transpileModule(source, {
  compilerOptions:{module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2020}
}).outputText)(api);

test('each block has five distinct questions linked to lessons in that block', async () => {
  const plugin = require('../plugins/local-search')({siteDir:process.cwd()});
  const docs = await plugin.loadContent();
  const lessons = docs.filter(doc => /\/\d+-/.test(doc.id));
  assert.deepEqual(new Set(Object.keys(api.blocks)), new Set(lessons.map(row => row.category)));
  for (const [key,tasks] of Object.entries(api.blocks)) {
    assert.equal(tasks.length,5);
    assert.equal(new Set(tasks.map(task=>task.prompt)).size,5);
    for (const task of tasks) {
      const lesson = lessons.find(row => Number(row.id.split('/').pop().split('-')[0]) === task.lesson);
      assert.equal(lesson?.category,key);
      assert.equal(new Set(task.options).size,3);
      assert.ok(task.options.includes(task.answer));
      assert.ok(task.reason.en && task.reason.es);
    }
  }
});

test('score depends on the chosen text even when questions change order', () => {
  for (const tasks of Object.values(api.blocks)) {
    const reversed = tasks.slice().reverse();
    const answers = reversed.map(row => row.answer);
    assert.equal(api.score(reversed,answers),5);
    answers[2] = 'incorrect';
    assert.equal(api.score(reversed,answers),4);
    assert.equal(api.score(reversed,[]),0);
  }
});
