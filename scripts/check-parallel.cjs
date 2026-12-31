// Independent checks run together; build stays sequential after they pass.
const {spawn} = require('node:child_process');

const npm = process.env.npm_execpath;
if (!npm) {
  console.error('Ejecuta este script mediante npm run check.');
  process.exitCode = 1;
} else {
  const run = name => new Promise(resolve => {
    const child = spawn(process.execPath, [npm, 'run', name], {stdio: 'inherit'});
    child.once('error', error => {
      console.error(name, error.message);
      resolve({name, ok: false});
    });
    child.once('close', (code, signal) => {
      resolve({name, ok: code === 0 && !signal});
    });
  });
  Promise.all(['test', 'typecheck'].map(run)).then(results => {
    for (const {name, ok} of results) console.log(name + ': ' + (ok ? 'OK' : 'ERROR'));
    if (results.some(result => !result.ok)) process.exitCode = 1;
  });
}
