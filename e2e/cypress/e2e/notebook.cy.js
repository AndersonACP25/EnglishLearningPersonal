import {openLessonTools} from '../support/actions/lessonTools';
describe('Cuaderno personal', () => {
  it('guarda, busca y elimina la misma nota en ambos idiomas', () => {
    cy.visit('/verb-tenses/present-simple');
    openLessonTools();
    cy.get('#mis-notas summary').click();
    cy.get('#mis-notas textarea').type('Práctica diaria');
    cy.get('#mis-notas [role="status"]').should('have.text', 'Guardado');
    cy.reload();
    cy.get('#mis-notas textarea').should('have.value', 'Práctica diaria');
    cy.visit('/en/cuaderno');
    cy.get('main input[type="search"]').type('otra');
    cy.get('main article').should('not.exist');
    cy.get('main input[type="search"]').clear().type('practica');
    cy.get('main article').should('have.length', 1).find('a').click();
    cy.get('#mis-notas textarea').should('be.visible').and('have.value', 'Práctica diaria');
    cy.get('#mis-notas button').click();
    cy.get('#mis-notas textarea').should('have.value', '');
    cy.visit('/cuaderno');
    cy.contains('main', 'tu primer apunte').should('be.visible');
  });
});
