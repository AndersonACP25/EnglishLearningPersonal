describe('Exportación de apuntes', () => {
  it('solo ofrece exportar resultados visibles y abre la impresión', () => {
    cy.visit('/cuaderno', {onBeforeLoad(win) {
      win.localStorage.setItem('elp-notes-v1:verb-tenses/63-conjugaciones',
        JSON.stringify({text:'Ejemplo privado',updated:100}));
      cy.stub(win, 'print').as('printNotes');
    }});
    cy.get('[data-testid="note-export"]').should('contain.text', '.txt').and('contain.text', '.md');
    cy.get('main input[type="search"]').type('ausente');
    cy.get('[data-testid="note-export"]').should('not.exist');
    cy.get('main input[type="search"]').clear();
    cy.contains('button','Imprimir / PDF').click();
    cy.get('@printNotes').should('have.been.calledOnce');
  });
});
