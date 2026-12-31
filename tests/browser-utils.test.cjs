const {test} = require('node:test');
const assert = require('node:assert/strict');
const load = require('./load-ts.cjs');
const {copyText} = load('src/utils/clipboard.ts');
const {downloadBlob} = load('src/utils/download.ts');
const {downloadText} = load('src/components/Notebook/download.ts');

function replaceGlobal(name, value) {
  const previous = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, {configurable:true, writable:true, value});
  return () => previous ? Object.defineProperty(globalThis, name, previous) : delete globalThis[name];
}

test('clipboard preserves exact text and propagates unavailable or rejected writes', async () => {
  const written = [];
  const restore = replaceGlobal('navigator', {clipboard:{writeText:async value=>written.push(value)}});
  try {
    await copyText('Hello · inglés\n');
    assert.deepEqual(written, ['Hello · inglés\n']);
    globalThis.navigator = {};
    await assert.rejects(copyText('test'), /Clipboard unavailable/);
    globalThis.navigator = {clipboard:{writeText:async()=>{throw Error('denied');}}};
    await assert.rejects(copyText('test'), /denied/);
  } finally { restore(); }
});

function downloadHarness(failClick = false) {
  const state = {blobs:[], revoked:[], timers:[], appended:[], clicks:0, removed:0};
  const anchor = {click(){state.clicks++; if(failClick)throw Error('blocked');}, remove(){state.removed++;}};
  const restores = [
    replaceGlobal('URL', {createObjectURL(blob){state.blobs.push(blob);return 'blob:test';}, revokeObjectURL(url){state.revoked.push(url);}}),
    replaceGlobal('document', {createElement(tag){assert.equal(tag,'a');return anchor;},body:{appendChild(node){state.appended.push(node);}}}),
    replaceGlobal('window', {setTimeout(callback,delay){state.timers.push({callback,delay});}})
  ];
  return {state,anchor,restore(){restores.reverse().forEach(fn=>fn());}};
}

test('text exports retain filename, MIME type, content and release object URL', async () => {
  const {state,anchor,restore} = downloadHarness();
  try {
    for (const [format,mime] of [['txt','text/plain'],['md','text/markdown']]) {
      downloadText('Inglés · Hello', format, 'ELP');
      assert.equal(anchor.download, 'ELP.'+format);
      assert.equal(anchor.href,'blob:test');
      assert.equal(state.blobs.at(-1).type,mime+';charset=utf-8');
      assert.equal(await state.blobs.at(-1).text(),'Inglés · Hello');
    }
    assert.equal(state.clicks,2);
    assert.equal(state.removed,2);
    assert.equal(state.appended.length,2);
    assert.deepEqual(state.revoked,[]);
    for(const timer of state.timers){assert.equal(timer.delay,30000);timer.callback();}
    assert.deepEqual(state.revoked,['blob:test','blob:test']);
  } finally { restore(); }
});

test('download releases resources even if browser click fails', () => {
  const {state,anchor,restore} = downloadHarness(true);
  try {
    const blob = new Blob(['{}'],{type:'application/json'});
    assert.throws(()=>downloadBlob(blob,'ELP.json'),/blocked/);
    assert.equal(anchor.download,'ELP.json');
    assert.equal(state.blobs[0],blob);
    assert.equal(state.removed,1);
    assert.equal(state.timers.length,1);
    state.timers[0].callback();
    assert.deepEqual(state.revoked,['blob:test']);
  } finally { restore(); }
});
