describe('Accesibilidad · foco de los controles de lectura',()=>{
  it('conserva el foco al revelar y ocultar una celda mediante teclado',()=>{
    cy.visit('/verb-tenses/present-simple');
    cy.contains('button','Activar estudio').should('be.enabled').click();
    cy.get('button[aria-label="Revelar contenido oculto"]').filter(':visible').first().should('exist').focus().should('be.focused').then(button=>{
      const element=button[0];
      cy.wrap(element).type('{enter}');
      cy.wrap(element).should('be.focused').and('have.attr','aria-expanded','true');
      cy.wrap(element).invoke('attr','aria-controls').then(id=>{
        cy.document().should(doc=>expect(doc.getElementById(id).hidden).to.equal(false));
      });
      cy.wrap(element).type('{enter}');
      cy.wrap(element).should('be.focused').and('have.attr','aria-expanded','false');
    });
  });
  it('devuelve el foco al filtro del menú al limpiar la búsqueda',()=>{
    cy.viewport(1440,900);
    cy.visit('/verb-tenses/present-simple');
    const filter='.theme-doc-sidebar-container input[type="search"]';
    cy.get(filter).should('be.visible').type('presente');
    cy.get('.theme-doc-sidebar-container').contains('button','Limpiar').focus().should('be.focused').type('{enter}');
    cy.get(filter).should('be.focused').and('have.value','');
  });
});
