const fs=require('node:fs');
function summarize(report){
  if(!report||report.error||report.auditReportVersion!==2||!report.vulnerabilities||!report.metadata?.vulnerabilities)throw Error('Invalid npm audit report');
  const counts=report.metadata.vulnerabilities;
  for(const k of ['info','low','moderate','high','critical','total'])if(!Number.isInteger(counts[k])||counts[k]<0)throw Error('Invalid audit counts');
  const roots=new Map();
  for(const [name,v] of Object.entries(report.vulnerabilities)){
    const advisories=(v.via||[]).filter(x=>x&&typeof x==='object');
    if(advisories.length)roots.set(name,{name,severity:v.severity,advisories:Array.from(new Set(advisories.map(a=>a.url||String(a.source)))),fixAvailable:v.fixAvailable,nodes:v.nodes||[]});
  }
  return {counts,roots:Array.from(roots.values()).sort((a,b)=>a.name.localeCompare(b.name)),advisoryCount:new Set(Array.from(roots.values()).flatMap(r=>r.advisories)).size};
}
if(require.main===module){try{console.log(JSON.stringify(summarize(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));}catch(e){console.error('Audit unavailable: '+e.message);process.exitCode=1;}}
module.exports={summarize};
