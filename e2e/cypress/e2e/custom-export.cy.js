describe('Exportación personalizada', () => {
  it('combina categorías y lecciones sin duplicados y permite quitar una lección', () => {
    let titles = [];
    cy.visit('/exportar', {onBeforeLoad(win) {
      cy.stub(win,'print').callsFake(() => {
        titles = Array.from(win.document.querySelectorAll('[data-lesson-print] h1'), h => h.textContent);
      });
    }});
    cy.contains('button','Imprimir / PDF').should('be.disabled');
    cy.get('[data-lesson]').first().check();
    cy.get('[data-category]').first().check();
    cy.get('[data-category]').eq(1).check();
    cy.get('[data-lesson]').first().uncheck();
    cy.get('[data-category]').eq(1).uncheck();
    cy.get('[data-lesson]').first().check();
    cy.get('[data-testid="export-list"] section').first().find('[data-lesson]').then(rows => {
      cy.get('[data-testid="export-count"]').should('contain.text','· ' + rows.length + ' /');
    });
    cy.contains('button','Limpiar selección').click();
    cy.get('[data-lesson]').eq(1).check();
    cy.get('[data-lesson]').first().check();
    cy.get('main input[type="search"]').type('zzznomatch');
    cy.get('[data-testid="export-count"]').should('contain.text','· 2 /');
    cy.contains('button','Imprimir / PDF').click();
    cy.wrap(null).should(() => {
      expect(titles).to.have.length(2);
      expect(titles[0]).to.contain('Abecedario');
    });
  });
});
