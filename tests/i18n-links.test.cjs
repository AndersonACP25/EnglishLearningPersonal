const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {inspect} = require('../scripts/check-i18n-links.cjs');

test('i18n guard identifies incoming and outgoing links across translation trees', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(),'elp-links-'));
  const put = (name, content) => {
    const file = path.join(root,name);
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,content);
  };
  const en = 'i18n/en/docusaurus-plugin-content-docs/current/';
  try {
    put('docs/a.md','[B](./nested/b.md#topic)\n[External](https://example.com/a.md)');
    put('docs/nested/b.md','Original');
    put('docs/nested/c.mdx','Original');
    put(en+'nested/b.md','[A](../a.md)\n[Same tree](./c.mdx)\n'+String.fromCharCode(96,96,96)+'md\n[Example](../a.md)\n'+String.fromCharCode(96,96,96));
    put(en+'nested/c.mdx','<Link to="/a">A</Link>');
    const issues=inspect(root);
    assert.equal(issues.length,2);
    assert.deepEqual(issues.map(x=>x.target).sort(),['a.md','nested/b.md']);
    put('docs/a.md','<Link to="/nested/b#topic">B</Link>');
    put(en+'nested/b.md','<Link to="/a">A</Link>\n[Same tree](./c.mdx)');
    assert.deepEqual(inspect(root),[]);
    put(en+'orphan.md','Missing source');
    assert.match(inspect(root)[0].reason,/no canonical source/);
  } finally {fs.rmSync(root,{recursive:true,force:true});}
});

test('preflight predicts incoming and outgoing boundary links before translating a batch', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'elp-plan-'));
  const en = 'i18n/en/docusaurus-plugin-content-docs/current/';
  const put = (name, content) => {
    const file = path.join(root, name);
    fs.mkdirSync(path.dirname(file), {recursive:true});
    fs.writeFileSync(file, content);
  };
  try {
    put('docs/index.md', '[A](./unit/a.md)');
    put('docs/unit/a.md', '[Index](../index.md#topics)\n[B](./b.md)');
    put('docs/unit/b.md', '[A](./a.md)');
    put('docs/old.md', '[Index](./index.md)');
    put(en+'old.md', '<Link to="/index">Index</Link>');
    assert.deepEqual(inspect(root), []);
    const single = inspect(root, ['unit/a.md']);
    assert.equal(single.length, 4);
    assert.deepEqual(single.map(x=>x.file).sort(), [
      'docs/index.md', 'docs/unit/a.md', 'docs/unit/a.md', 'docs/unit/b.md'
    ]);
    const batch = inspect(root, ['unit/a.md', 'unit/b.md']);
    assert.equal(batch.length, 2);
    assert.deepEqual(batch.map(x=>x.target).sort(), ['index.md','unit/a.md']);
    assert.throws(()=>inspect(root,['unknown.md']), /Unknown canonical document/);
    put('docs/index.md', '<Link to="/unit/a">A</Link>');
    put(en+'unit/a.md', '<Link to="/index#topics">Index</Link>\n[B](./b.md)');
    put(en+'unit/b.md', '[A](./a.md)');
    assert.deepEqual(inspect(root), []);
  } finally {fs.rmSync(root,{recursive:true,force:true});}
});
