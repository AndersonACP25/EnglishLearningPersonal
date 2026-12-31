describe('Palabra del día', () => {
  it('permite practicar y navegar por el historial en ambos idiomas', () => {
    cy.clock(new Date(2026, 0, 7, 12).getTime(), ['Date']);
    const card = '[data-testid="daily-word"]';
    cy.visit('/');
    cy.get(card + ' strong[lang="en"]').invoke('text').then(word => {
      cy.contains(card + ' button', 'Practicar').click();
      cy.contains(card + ' button[lang="en"]', word).click();
      cy.contains(card, '¡Correcto!').should('be.visible');
      cy.get(card + ' select').select('1');
      cy.get(card + ' strong[lang="en"]').should('not.have.text', word);
      cy.visit('/en/');
      cy.get(card + ' strong[lang="en"]').should('have.text', word);
      cy.contains(card + ' h2', 'Word of the day').should('be.visible');
    });
  });
});
