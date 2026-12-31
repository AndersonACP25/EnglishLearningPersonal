import {openLessonTools} from '../support/actions/lessonTools';
describe('Exportar una lección', () => {
  it('imprime todas las pestañas y solo incluye respuestas bajo petición', () => {
    const copies = [];
    cy.visit('/verb-tenses/present-simple', {onBeforeLoad(win) {
      cy.stub(win, 'print').callsFake(() => {
        copies.push(win.document.querySelector('[data-lesson-print]').textContent);
      });
    }});
    openLessonTools();
    cy.get('#mis-notas summary').click();
    cy.get('#mis-notas textarea').type('Anotación privada');
    cy.get('[data-testid="lesson-export"]').within(() => {
      cy.get('summary').click();
      cy.contains('button', 'Imprimir / PDF').click();
      cy.get('input').check();
      cy.contains('button', 'Imprimir / PDF').click();
    });
    cy.get('[data-lesson-print]').should('not.exist').then(() => {
      expect(copies).to.have.length(2);
      expect(copies[0]).to.include('Interrogativa').and.not.include('Mostrar respuestas');
      expect(copies[1]).to.include('Mostrar respuestas y explicaciones');
      expect(copies.join('')).not.to.include('Anotación privada');
    });
  });

  it('prepara todas las lecciones de la categoría actual y conserva la opción del manual', () => {
    let count = 0;
    cy.visit('/verb-tenses/present-simple', {onBeforeLoad(win) {
      cy.stub(win, 'print').callsFake(() => {
        count = win.document.querySelectorAll('[data-lesson-print] h1').length;
      });
    }});
    openLessonTools();
    cy.get('[data-testid="lesson-export"]').within(() => {
      cy.get('summary').click();
      cy.get('option[value="manual"]').should('contain.text', 'Manual completo');
      cy.get('select').select('category');
      cy.get('option:checked').invoke('text').then(label => {
        const expected = Number(label.match(/\d+/)[0]);
        expect(expected).to.be.greaterThan(1);
        cy.contains('button', 'Imprimir / PDF').click();
        cy.get('[role="alert"]').should('not.exist');
        cy.contains('button', 'Imprimir / PDF', {timeout: 30000}).should('be.enabled')
          .then(() => expect(count).to.equal(expected));
      });
    });
  });
});
