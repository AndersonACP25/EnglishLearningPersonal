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
