describe('Respaldos locales', () => {
  it('previsualiza y conserva los cambios locales salvo confirmación explícita', () => {
    const key = 'elp-notes-v1:verb-tenses/63-conjugaciones';
    const file = {format:'elp-study', version:1, created:Date.now(),
      records:[{key,value:{text:'Nota importada',updated:100}}]};
    cy.visit('/cuaderno', {onBeforeLoad(win) {
      win.localStorage.setItem(key, JSON.stringify({text:'Nota local',updated:200}));
    }});
    cy.get('[data-testid="backup"] summary').click();
    cy.get('[data-testid="backup"] input[type="file"]').selectFile({
      contents:Cypress.Buffer.from(JSON.stringify(file)),fileName:'copia.json',mimeType:'application/json'
    });
    cy.contains('button','Confirmar importación').should('be.disabled');
    cy.get('main article').should('contain.text','Nota local');
    cy.get('[data-testid="backup"] input[type="checkbox"]').check();
    cy.contains('button','Confirmar importación').click();
    cy.get('main article').should('contain.text','Nota importada');
    cy.reload();
    cy.get('main article').should('contain.text','Nota importada');
  });
});
