const {test} = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const source = require('node:fs').readFileSync('src/components/Notebook/collection.ts', 'utf8');

function exporter(fetch) {
  const api = {};
  new Function('exports', 'require', 'document', 'fetch', ts.transpileModule(source, {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}
  }).outputText)(api, () => ({}), {createElement: () => ({})}, fetch);
  return api.collectLessons;
}

const options = {lessons: [{route: '/one'}, {route: '/two'}], base: '/en/', format: 'md'};
test('an unavailable page stops the export at its localized URL', async () => {
  const paths = [];
  const collect = exporter(async path => { paths.push(path); return {ok: false}; });
  await assert.rejects(collect({...options, signal: new AbortController().signal}), /en\/one/);
  assert.deepEqual(paths, ['/en/one']);
});

test('cancelling prevents any further requests', async () => {
  const controller = new AbortController();
  controller.abort();
  let requests = 0;
  const collect = exporter(() => { requests++; });
  await assert.rejects(collect({...options, signal: controller.signal}), {name: 'AbortError'});
  assert.equal(requests, 0);
});
