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
