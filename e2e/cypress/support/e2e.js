// Reusable commands for stable application landmarks.
Cypress.Commands.add('searchLessons', query => {
  cy.visit('/buscar');
  cy.get('#elp-search').should('be.visible').clear().type(query);
  cy.get('section[aria-label="Resultados"] article').should('have.length.at.least', 1);
});
