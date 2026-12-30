describe('Mi progreso', () => {
  it('muestra el historial local sin modificar el estado manual', () => {
    cy.visit('/progreso', {onBeforeLoad(win) {
      win.localStorage.setItem('elp-activity-v1:verb-tenses/63-conjugaciones',
        JSON.stringify({last: Date.now(), total: 75000, day: '2025-1-1', today: 0}));
    }});
    cy.get('[data-testid="study-history"]').within(() => {
      cy.contains('strong', '00:01:15').should('be.visible');
      cy.get('a[href="/conjugaciones"]').should('contain.text', 'Conjugaciones');
    });
    cy.get('[data-testid="progress-count"]').should('have.text', '0 / 70');
  });

  it('conserva la meta semanal y la racha entre idiomas', () => {
    cy.visit('/progreso', {onBeforeLoad(win) {
      const now = new Date();
      const day = [now.getFullYear(), now.getMonth()+1, now.getDate()].join('-');
      win.localStorage.setItem('elp-activity-v1:verb-tenses/63-conjugaciones',
        JSON.stringify({last: now.getTime(), total: 900000, day, today: 900000}));
    }});
    cy.get('[data-testid="weekly-goal"] select').select('15');
    cy.get('[data-testid="current-streak"]').should('have.text','1 día');
    cy.visit('/en/progreso');
    cy.get('[data-testid="weekly-goal"] select').should('have.value','15');
    cy.get('[data-testid="current-streak"]').should('have.text','1 day');
    cy.contains('Weekly goal reached!').should('be.visible');
  });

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
