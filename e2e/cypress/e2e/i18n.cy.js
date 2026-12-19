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
  it('muestra la portada inglesa completa y conserva sus enlaces', () => {
    cy.visit('/en/');
    cy.contains('h1', 'Learn English.').should('be.visible');
    cy.contains('h2', 'Learning tools').should('be.visible');
    cy.contains('h2', 'Learning path').should('be.visible');
    cy.contains('strong', /^69$/).should('be.visible');
    cy.contains('a', 'Start learning').click();
    cy.location('pathname').should('match', /^\/en\/fundamentals\/?$/);
  });
  it('presenta el proyecto en inglés y vuelve a la portada localizada', () => {
    cy.visit('/en/acerca');
    cy.contains('h2', 'About the author').should('be.visible');
    cy.contains('strong', 'Anderson Castillo').should('be.visible');
    cy.contains('a', 'Explore lessons').click();
    cy.location('pathname').should('match', /^\/en\/?$/);
    cy.contains('h1', 'Learn English.').should('be.visible');
  });
  it('mantiene accesibles las referencias todavía no traducidas', () => {
    cy.visit('/en/');
    cy.contains('a', 'Study guide and levels').should('have.attr', 'href', '/en/study-guide').click();
    cy.location('pathname').should('match', /^\/en\/study-guide\/?$/);
    cy.get('.markdown').should('be.visible');
    cy.visit('/en/');
    cy.contains('a', 'Reference sources').should('have.attr', 'href', '/en/resources').click();
    cy.location('pathname').should('match', /^\/en\/resources\/?$/);
    cy.get('.markdown').should('be.visible');
  });
});
