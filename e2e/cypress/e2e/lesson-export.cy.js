describe('Exportar una lección', () => {
  it('imprime todas las pestañas y solo incluye respuestas bajo petición', () => {
    const copies = [];
    cy.visit('/verb-tenses/present-simple', {onBeforeLoad(win) {
      cy.stub(win, 'print').callsFake(() => {
        copies.push(win.document.querySelector('[data-lesson-print]').textContent);
      });
    }});
    cy.get('#mis-notas summary').click();
    cy.get('#mis-notas textarea').type('Anotación privada');
    cy.get('[data-testid="lesson-export"]').within(() => {
      cy.get('summary').click();
      cy.contains('button', 'Imprimir / PDF').click();
      cy.get('input').check();
      cy.contains('button', 'Imprimir / PDF').click();
    });
    cy.get('[data-lesson-print]').should('not.exist').then(() => {
      expect(copies).to.have.length(2);
      expect(copies[0]).to.include('Interrogativa').and.not.include('Mostrar respuestas');
      expect(copies[1]).to.include('Mostrar respuestas y explicaciones');
      expect(copies.join('')).not.to.include('Anotación privada');
    });
  });
});
