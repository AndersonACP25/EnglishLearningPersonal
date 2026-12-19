import {conjugation,flashcards,exercises} from '../support/actions/practice';

describe('Herramientas de aprendizaje', () => {
  it('genera formas correctas de cut y write', () => {
    cy.visit('/conjugaciones');
    conjugation.verb('cut');
    conjugation.person('She');
    cy.get('section[aria-label="Present Tenses"]').should('contain.text', 'She is cutting.');
    conjugation.verb('write');
    conjugation.type('question');
    cy.get('section[aria-label="Present Tenses"]').should('contain.text', 'Does she write reports?');
    cy.get('section[aria-label="Future Tenses"]').should('contain.text', 'Will she have written reports?');
  });
  it('revela una flashcard y registra su valoración', () => {
    cy.visit('/flashcards');
    flashcards.rateKnown();
    cy.get('progress[aria-label="Progreso de sesión"]').should('have.attr', 'value', '1');
    cy.window().should(win => {
      const ratings = JSON.parse(win.localStorage.getItem('elp-flashcards-v1'));
      expect(Object.values(ratings)).to.include('known');
    });
  });
  it('evalúa una respuesta incorrecta y avanza a otra pregunta', () => {
    cy.visit('/ejercicios');
    exercises.chooseType('fill');
    exercises.start();
    exercises.answer().type('zzzzincorrecto');
    exercises.check();
    cy.contains('h3', 'Revisa tu respuesta').should('be.visible');
    exercises.next();
    exercises.answer().should('have.value', '');
  });
});
