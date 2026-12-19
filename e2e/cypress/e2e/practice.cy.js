describe('Herramientas de aprendizaje', () => {
  it('genera formas correctas de cut y write', () => {
    cy.visit('/conjugaciones');
    cy.get('select[id$="-verb"]').select('cut');
    cy.get('select[id$="-person"]').select('She');
    cy.get('section[aria-label="Present Tenses"]').should('contain.text', 'She is cutting.');
    cy.get('select[id$="-verb"]').select('write');
    cy.get('select[id$="-type"]').select('question');
    cy.get('section[aria-label="Present Tenses"]').should('contain.text', 'Does she write reports?');
    cy.get('section[aria-label="Future Tenses"]').should('contain.text', 'Will she have written reports?');
  });
  it('revela una flashcard y registra su valoración', () => {
    cy.visit('/flashcards');
    cy.contains('button', 'Comenzar sesión').click();
    cy.contains('button', 'Mostrar respuesta').click();
    cy.contains('button', 'Lo recordé').click();
    cy.get('progress[aria-label="Progreso de sesión"]').should('have.attr', 'value', '1');
    cy.window().should(win => {
      const ratings = JSON.parse(win.localStorage.getItem('elp-flashcards-v1'));
      expect(Object.values(ratings)).to.include('known');
    });
  });
  it('evalúa una respuesta incorrecta y avanza a otra pregunta', () => {
    cy.visit('/ejercicios');
    cy.get('[data-testid="exercise-type"]').should('be.enabled').select('fill').should('have.value', 'fill');
    cy.contains('button', 'Comenzar práctica').click();
    cy.get('[data-testid="exercise-answer"]').type('zzzzincorrecto');
    cy.contains('button', 'Comprobar respuesta').click();
    cy.contains('h3', 'Revisa tu respuesta').should('be.visible');
    cy.contains('button', 'Siguiente pregunta').click();
    cy.get('[data-testid="exercise-answer"]').should('have.value', '');
  });
});
