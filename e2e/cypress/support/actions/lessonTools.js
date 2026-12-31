export function openLessonTools() {
  const toggle = '[data-testid="lesson-tools"]';
  cy.get(toggle).should('be.enabled').and('have.attr', 'aria-expanded', 'false');
  cy.get(toggle).click();
  cy.get(toggle).should('have.attr', 'aria-expanded', 'true');
  return cy.get('#lesson-options').should('be.visible');
}
