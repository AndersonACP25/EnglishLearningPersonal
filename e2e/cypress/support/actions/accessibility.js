// Diagnostic baseline: record all findings, including incomplete manual checks.
export function auditAccessibility(name){
  cy.task('a11y:source').then(source=>{
    cy.window().then(win=>{win.eval(source);});
  });
  return cy.window().then({timeout:60000},win=>win.axe.run(win.document,{
    runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}
  })).then(results=>{
    const report={name,url:results.url,version:results.testEngine.version,violations:results.violations,incomplete:results.incomplete,passes:results.passes.map(rule=>rule.id)};
    expect(report.version).to.equal('4.11.1');
    expect(report.passes.length+report.violations.length+report.incomplete.length,'rules evaluated').to.be.greaterThan(0);
    cy.task('a11y:report',report).then(()=>{
      const regressions=report.violations.filter(rule=>['link-in-text-block','scrollable-region-focusable'].includes(rule.id));
      expect(regressions.map(rule=>({id:rule.id,targets:rule.nodes.map(node=>node.target)})), 'regression: corrected link and scroll rules').to.deep.equal([]);
    });
  });
}
