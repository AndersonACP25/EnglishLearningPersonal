const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');

// Target the syntax that caused [object Set] in the browser build.
// Object spread and array/argument spreads are intentionally not forbidden.
function violations(source,filename='sample.ts'){
  const ast=ts.createSourceFile(filename,source,ts.ScriptTarget.Latest,true);
  const findings=[];
  function visit(node){
    if(ts.isSpreadElement(node)&&ts.isArrayLiteralExpression(node.parent)){
      let expr=node.expression;
      while(ts.isParenthesizedExpression(expr)||ts.isAsExpression(expr)||ts.isNonNullExpression(expr)||ts.isTypeAssertionExpression(expr))expr=expr.expression;
      const direct=ts.isNewExpression(expr)&&ts.isIdentifier(expr.expression)&&['Set','Map'].includes(expr.expression.text);
      const iterator=ts.isCallExpression(expr)&&ts.isPropertyAccessExpression(expr.expression)&&['keys','values','entries'].includes(expr.expression.name.text)&&
        !(ts.isIdentifier(expr.expression.expression)&&['Object','Array','Reflect'].includes(expr.expression.expression.text));
      if(direct||iterator)findings.push(ast.getLineAndCharacterOfPosition(node.getStart(ast)).line+1);
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);
  return findings;
}
function walk(dir){
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
    const filename=path.join(dir,entry.name);
    return entry.isDirectory()?walk(filename):/\.(?:tsx?|jsx?)$/.test(entry.name)?[filename]:[];
  });
}

test('iterable spread policy detects risky array materialization, not safe array/object spread',()=>{
  assert.deepEqual(violations('const x=[...new Set<string>(items)];'),[1]);
  assert.deepEqual(violations('const x=[...(new Map(items))];'),[1]);
  assert.deepEqual(violations('const x=[...map.values()];'),[1]);
  assert.deepEqual(violations('const x=Array.from(new Set(items)); const y=[...items]; const z={...obj}; const w=[...Object.keys(obj)];'),[]);
  assert.deepEqual(violations('fn(...items); // [...new Set(items)]'),[]);
});

test('client source avoids direct iterable spread that regressed in the production build',()=>{
  const root=path.resolve(__dirname,'..');
  const files=walk(path.join(root,'src'));
  assert.ok(files.length>0,'client files were scanned');
  const findings=files.flatMap(filename=>violations(fs.readFileSync(filename,'utf8'),filename).map(line=>path.relative(root,filename)+':'+line));
  assert.deepEqual(findings,[],'Use Array.from for Set/Map and iterator materialization; inspect reported expressions.');
});
