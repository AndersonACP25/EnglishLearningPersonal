describe('Proyecto y novedades', () => {
  it('presenta el propósito, autor y biblioteca desde Acerca del proyecto', () => {
    cy.visit('/acerca');
    cy.contains('h1', 'EnglishLearningPersonal').should('be.visible');
    cy.contains('h2', 'Sobre el autor').should('be.visible');
    cy.contains('strong', 'Anderson Castillo').should('be.visible');
    cy.contains('a', 'Ver novedades').click();
    cy.location('pathname').should('match', /^\/novedades\/?$/);
    cy.contains('a', 'Learning Experience 2.0').should('be.visible');
  });
  it('abre una publicación y vuelve a la biblioteca', () => {
    cy.visit('/novedades');
    cy.contains('a', 'De apuntes personales a una plataforma de aprendizaje').click();
    cy.location('pathname').should('include', '/novedades/de-apuntes-a-plataforma');
    // Scope to the actual publication, not the hidden navbar dropdown.
    cy.get('article .markdown').contains('a[href="/acerca"]', 'Acerca del proyecto').should('be.visible').click();
    cy.location('pathname').should('match', /^\/acerca\/?$/);
    cy.contains('a', 'Explorar lecciones').click();
    cy.location('pathname').should('eq', '/');
    cy.contains('strong', /^69$/).should('be.visible');
  });
});
