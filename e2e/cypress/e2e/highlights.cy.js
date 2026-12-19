describe('Resaltados persistentes',()=>{
  it('guarda, restaura y elimina un resaltado de la lección',()=>{
    cy.visit('/verb-tenses/present-simple');
    cy.get('section[aria-label="Resaltados"] summary').click();
    cy.get('.markdown p').contains('El presente simple es una de las estructuras').then($p=>{
      const node=$p[0].firstChild;
      const doc=$p[0].ownerDocument;
      const range=doc.createRange();
      range.setStart(node,0);range.setEnd(node,18);
      const selection=doc.getSelection();
      selection.removeAllRanges();selection.addRange(range);
      doc.dispatchEvent(new Event('selectionchange'));
    });
    cy.contains('button',/^Amarillo$/).should('be.enabled').click();
    cy.get('section[aria-label="Resaltados"]').contains('El presente simple').should('be.visible');
    cy.window().then(win=>expect(win.CSS.highlights.get('elp-yellow').size).to.be.greaterThan(0));
    cy.reload();
    cy.get('section[aria-label="Resaltados"] summary').click();
    cy.get('section[aria-label="Resaltados"]').contains('El presente simple').should('be.visible');
    cy.window().then(win=>expect(win.CSS.highlights.get('elp-yellow').size).to.be.greaterThan(0));
    cy.get('section[aria-label="Resaltados"]').contains('button','Eliminar').click();
    cy.contains('Aún no hay resaltados.').should('be.visible');
    cy.window().then(win=>expect(win.CSS.highlights.get('elp-yellow').size).to.eq(0));
  });
});
