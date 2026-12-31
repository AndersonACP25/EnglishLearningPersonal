describe('Exámenes por bloque', () => {
  it('corrige al finalizar y conserva la mejor marca entre idiomas', () => {
    cy.visit('/examenes', {onBeforeLoad(win) {
      win.localStorage.setItem('elp-exam-best-v1:fundamentals', '5');
    }});
    cy.get('[data-block]').should('have.length',7);
    cy.get('[data-block="fundamentals"]').click();
    cy.contains('button','Finalizar').should('be.disabled');
    cy.get('fieldset').should('have.length',5).each(row => {
      cy.wrap(row).find('input').first().check();
    });
    cy.contains('button','Finalizar').click();
    cy.get('[data-testid="exam-score"]').should('contain.text','/ 5');
    cy.get('fieldset a').should('have.length',5);
    cy.contains('button','Reintentar').click();
    cy.get('fieldset input:checked').should('not.exist');
    cy.visit('/en/examenes');
    cy.get('[data-block="fundamentals"]').should('contain.text','Best score · 5 / 5');
  });
});

describe('Historial y repaso espaciado', () => {
  it('recupera el historial y permite iniciar un repaso vencido', () => {
    cy.visit('/examenes', {onBeforeLoad(win) {
      win.localStorage.setItem('elp-exam-history-v1:grammar', JSON.stringify([{at:1000,points:2}]));
    }});
    cy.get('[data-testid="exam-history"] summary').click();
    cy.get('[data-testid="exam-history"] li').should('contain.text','2 / 5');
    cy.get('[data-testid="exam-due"] button').click();
    cy.get('fieldset').should('have.length',5).each(row => cy.wrap(row).find('input').first().check());
    cy.contains('button','Finalizar').click();
    cy.get('[data-testid="next-review"]').should('be.visible');
    cy.visit('/en/examenes');
    cy.get('[data-testid="exam-due"]').should('not.exist');
    cy.get('[data-testid="exam-history"] summary').click();
    cy.get('[data-testid="exam-history"] li').should('have.length',2);
  });
});
