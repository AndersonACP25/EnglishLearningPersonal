// Reusable commands for stable application landmarks.
Cypress.Commands.add('searchLessons', query => {
  cy.visit('/buscar');
  cy.get('#elp-search').should('be.visible').and('be.enabled').clear().type(query).should('have.value', query);
  cy.get('section[aria-label="Resultados"]').should(section => {
    expect(section.find('article').length, 'resultados para ' + query + ' (índice: ' + section.attr('data-index-count') + '): ' + section.text().slice(0, 200)).to.be.greaterThan(0);
  });
});
