const ts = require('typescript');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');
// Transpile isolated TypeScript logic using the existing compiler.
module.exports = function load(relative) {
  const filename = path.resolve(__dirname, '..', relative);
  const {outputText} = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022}});
  const mod = new Module(filename, module);
  mod.filename = filename;
  mod.paths = module.paths;
  mod._compile(outputText, filename);
  return mod.exports;
};
