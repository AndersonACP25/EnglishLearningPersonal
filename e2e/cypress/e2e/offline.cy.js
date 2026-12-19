describe('Gestor offline',()=>{
  it('muestra el gestor bilingüe y calcula recursos con el worker real',()=>{
    cy.visit('/offline');
    cy.contains('h1','Contenido offline').should('be.visible');
    cy.get('[data-testid="offline-estimate"]').should('contain.text','MB');
    cy.get('[data-testid="offline-download"]').should('be.enabled');
    cy.contains('label','Español').find('input').uncheck();
    cy.get('[data-testid="offline-download"]').should('be.disabled');
    cy.visit('/en/offline');
    cy.contains('h1','Offline content').should('be.visible');
    cy.get('[data-testid="offline-estimate"]').should('contain.text','MB');
  });
});
