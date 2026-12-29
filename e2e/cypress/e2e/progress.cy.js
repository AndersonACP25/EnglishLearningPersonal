describe('Mi progreso', () => {
  it('comparte el avance entre idiomas y permite volver a pendiente', () => {
    cy.visit('/verb-tenses/present-simple');
    cy.get('[data-testid="lesson-status"]').select('active');
    cy.reload();
    cy.get('[data-testid="lesson-status"]').should('have.value', 'active');
    cy.get('a[href="/progreso"]').filter(':visible').last().click();
    cy.get('[data-testid="progress-count"]').should('have.text', '0 / 70');
    cy.contains('main a', 'Retomar').click();
    cy.get('[data-testid="lesson-status"]').select('done');
    cy.visit('/en/progreso');
    cy.get('[data-testid="progress-count"]').should('have.text', '1 / 70');
    cy.get('main small[data-state="done"]').should('have.length', 1).click();
    cy.get('[data-testid="lesson-status"]').should('have.value', 'done').select('pending');
    cy.visit('/progreso');
    cy.get('[data-testid="progress-count"]').should('have.text', '0 / 70');
  });
});
