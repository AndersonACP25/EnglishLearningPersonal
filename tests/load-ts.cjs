const ts = require('typescript');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');
// Transpile isolated TypeScript logic using the existing compiler.
module.exports = function load(relative) {
  const cache = new Map();
  return loadFile(path.resolve(__dirname, '..', relative));

  function loadFile(filename) {
  if (cache.has(filename)) return cache.get(filename).exports;
  const {outputText} = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022}});
  const mod = new Module(filename, module);
  mod.filename = filename;
  mod.paths = module.paths;
  cache.set(filename, mod);
  const originalRequire = mod.require.bind(mod);
  mod.require = name => {
    if (name.startsWith('.')) {
      const candidate = path.resolve(path.dirname(filename), name);
      const tsFile = candidate.endsWith('.ts') ? candidate : candidate + '.ts';
      if (fs.existsSync(tsFile)) return loadFile(tsFile);
    }
    return originalRequire(name);
  };
  try { mod._compile(outputText, filename); }
  catch (error) { cache.delete(filename); throw error; }
  return mod.exports;
  }
};
