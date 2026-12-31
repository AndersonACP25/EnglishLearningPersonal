const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const source = require('node:fs').readFileSync('src/components/Notebook/format.ts','utf8');
const api = {};
new Function('exports', ts.transpileModule(source, {
  compilerOptions:{module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2020}
}).outputText)(api);
const note = {title:'Práctica [A]', text:'¿Qué tal?\nI’m fine.\n```\n<example>', updated:0};
test('plain text preserves accents, line breaks, dates and only selected content',()=>{
  const result = api.formatNotes([note], 'Mi cuaderno','txt');
  assert.equal(result, 'Mi cuaderno\n\nPráctica [A]\n1970-01-01T00:00:00.000Z\n\n'+note.text+'\n');
});
test('Markdown escapes headings and encloses embedded fences in longer fences',()=>{
  const result = api.formatNotes([note], 'My notebook','md');
  assert.ok(result.startsWith('# My notebook\n\n## Práctica \\[A\\]'));
  assert.ok(result.endsWith('````\n'+note.text+'\n````\n'));
});
