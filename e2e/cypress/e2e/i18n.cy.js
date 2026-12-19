describe('Internacionalización inicial', () => {
  it('sirve español e inglés sin modificar las rutas originales', () => {
    cy.visit('/');
    cy.get('html').should('have.attr', 'lang', 'es');
    cy.visit('/en/');
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('a[href="/en/buscar"]').filter(':visible').first().should('contain.text', 'Search').click();
    cy.location('pathname').should('match', /^\/en\/buscar\/?$/);
    cy.get('#elp-search').should('be.enabled').type('Present Simple');
    cy.contains('h2', '51 · Present Simple').should('be.visible');
    cy.contains('h2', '51 · Present Simple').closest('article').contains('a', 'Ver lección').click();
    cy.location('pathname').should('match', /^\/en\//);
    cy.get('.markdown').should('be.visible');
  });
  it('conserva la herramienta de flashcards en el segundo idioma', () => {
    cy.visit('/en/flashcards');
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.contains('button', 'Comenzar sesión').should('be.visible');
  });
});
