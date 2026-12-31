const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
function luminance(hex){
  const rgb=hex.match(/[a-f0-9]{2}/gi).map(x=>parseInt(x,16)/255);
  return rgb.map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0);
}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
test('semantic text tokens meet 4.5:1 on representative light and dark surfaces',()=>{
  const css=fs.readFileSync(path.join(__dirname,'../src/css/tokens.css'),'utf8');
  const blocks=[css.match(/:root\s*\{([^}]+)\}/)[1],css.match(/\[data-theme='dark'\]\s*\{([^}]+)\}/)[1]];
  for(const [i,block] of blocks.entries()){
    const tokens=Object.fromEntries([...block.matchAll(/(--[\w-]+):\s*(#[a-f0-9]{6})\s*;/gi)].map(m=>[m[1],m[2]]));
    const surfaces=[tokens['--learning-surface'],...(i?['#1b1b1d','#242526']:['#ffffff'])];
    for(const key of ['--elp-accent-text','--elp-success-text','--elp-danger-text','--ifm-color-primary']){
      assert.ok(tokens[key],key);
      for(const surface of surfaces)assert.ok(contrast(tokens[key],surface)>=4.5,key+' on '+surface+' ('+contrast(tokens[key],surface).toFixed(2)+')');
    }
  }
});
test('highlight text and progress badge pairs meet 4.5:1',()=>{
  const css=fs.readFileSync(path.join(__dirname,'../src/components/Highlights/styles.module.css'),'utf8');
  const progress=fs.readFileSync(path.join(__dirname,'../src/components/Progress/styles.module.css'),'utf8');
  const pairs=[...css.matchAll(/--swatch:(#[a-f0-9]{6});--ink:(#[a-f0-9]{6})/gi),...progress.matchAll(/background:\s*(#[a-f0-9]{6});\s*color:\s*(#[a-f0-9]{6})/gi)];
  assert.ok(pairs.length>=6);
  for(const [,bg,fg] of pairs)assert.ok(contrast(bg,fg)>=4.5,bg+' / '+fg);
});
