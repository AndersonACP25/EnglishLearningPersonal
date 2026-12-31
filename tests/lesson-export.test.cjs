const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const source = require('node:fs').readFileSync('src/components/Notebook/lesson.ts','utf8');
const api = {};
new Function('exports', ts.transpileModule(source, {
  compilerOptions:{module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2020}
}).outputText)(api);

test('tables keep empty cells, accents and literal pipes', () => {
  const rows = [['Español', 'English'], ['sí | no', '']];
  assert.equal(api.formatTable(rows, false), 'Español\tEnglish\nsí | no\t');
  assert.equal(api.formatTable(rows, true), '| Español | English |\n| --- | --- |\n| sí \\| no |  |');
  assert.equal(api.formatTable([], true), '');
});
