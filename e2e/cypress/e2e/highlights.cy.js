import {highlights} from '../support/actions/highlights';

describe('Resaltados persistentes',()=>{
  it('guarda, restaura y elimina un resaltado de la lección',()=>{
    cy.visit('/verb-tenses/present-simple');
    highlights.open();
    highlights.selectText('El presente simple es una de las estructuras',18);
    highlights.panel().find('summary').should('contain.text','0 resaltados');
    highlights.apply(/^Amarillo$/);
    highlights.panel().find('summary').should('contain.text','1 resaltado').and('not.contain.text','1 resaltados');
    highlights.panel().contains('El presente simple').should('be.visible');
    cy.window().then(win=>expect(win.CSS.highlights.get('elp-yellow').size).to.be.greaterThan(0));
    cy.reload();
    highlights.open();
    highlights.panel().contains('El presente simple').should('be.visible');
    cy.window().then(win=>expect(win.CSS.highlights.get('elp-yellow').size).to.be.greaterThan(0));
    highlights.remove();
    highlights.panel().find('summary').should('contain.text','0 resaltados');
    cy.contains('Aún no hay resaltados.').should('be.visible');
    cy.window().then(win=>expect(win.CSS.highlights.get('elp-yellow').size).to.eq(0));
  });
});

describe('Paleta contextual', () => {
  it('resalta desde la lectura en móvil con las herramientas cerradas', () => {
    cy.viewport(375,812);
    cy.visit('/verb-tenses/present-simple');
    cy.get('[data-testid="lesson-tools"]').should('have.attr','aria-expanded','false');
    cy.window().should(win => expect(win.CSS.highlights.has('elp-green')).to.equal(true));
    cy.contains('.theme-doc-markdown p','El presente simple es una de las estructuras')
      .then(row => row[0].scrollIntoView({block:'center'}));
    highlights.selectText('El presente simple es una de las estructuras',18);
    cy.get('[data-testid="highlight-palette"] button[aria-label="Verde"]').should('be.visible').click();
    cy.get('[data-testid="highlight-palette"]').should('not.exist');
    cy.window().should(win => expect(win.CSS.highlights.get('elp-green').size).to.equal(1));
    highlights.open();
    highlights.panel().contains('El presente simple').should('be.visible');
  });
});
