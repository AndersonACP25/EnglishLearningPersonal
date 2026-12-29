import {search} from '../support/actions/search';
import {selectors} from '../support/selectors';

describe('Biblioteca y búsqueda', () => {
  it('muestra el catálogo actualizado y abre el buscador desde la navegación', () => {
    cy.visit('/');
    cy.contains('strong', /^70$/).should('be.visible');
    cy.get('a[href="/buscar"]').filter(':visible').first().click();
    cy.location('pathname').should('match', /^\/buscar\/?$/);
    cy.get(selectors.search.input).should('be.visible');
    search.articles().should('have.length.at.least', 1);
  });
  it('encuentra resultados sin tildes y abre una lección', () => {
    cy.searchLessons('pronunciacion');
    search.articles().first().find('h2').should('not.be.empty');
    search.articles().first().contains('a', 'Ver lección').then(link => {
      const href = link.attr('href');
      cy.wrap(link).click();
      cy.location('pathname').should('eq', new URL(href, 'http://localhost:3000').pathname);
    });
    cy.get('.markdown').should('be.visible');
  });
  it('busca con sugerencias sin depender de eventos del campo de texto', () => {
    search.open();
    cy.contains('button', 'Present Simple').should('be.enabled').click();
    cy.get(selectors.search.input).should('have.value', 'Present Simple');
    search.articles().should('have.length.at.least', 1);
    search.results().should('contain.text', 'Present Simple');
  });
  it('muestra estado vacío y permite limpiar la consulta', () => {
    search.open();
    cy.get(selectors.search.input).should('be.enabled').type('zzzzelpnoresultzzzz').should('have.value', 'zzzzelpnoresultzzzz');
    cy.contains('No encontramos coincidencias').should('be.visible');
    cy.contains('button', 'Limpiar').click();
    cy.get(selectors.search.input).should('have.value', '');
    search.articles().should('have.length.at.least', 1);
  });
  it('guarda un resultado y conserva el favorito tras recarga', () => {
    cy.searchLessons('Present Simple');
    search.articles().first().within(() => {
      cy.get('button[aria-label^="Guardar en favoritos:"]').should('be.enabled').click();
      cy.get('button[aria-pressed="true"]').should('be.visible');
    });
    cy.reload();
    cy.get(selectors.search.input).should('be.enabled').type('Present Simple').should('have.value', 'Present Simple');
    search.articles().first().within(() => {
      cy.get('button[aria-pressed="true"]').should('be.visible').click();
      cy.get('button[aria-pressed="false"]').should('be.visible');
    });
  });
  it('permite buscar y abrir una lección en móvil', () => {
    cy.viewport(375, 812);
    cy.searchLessons('Present Simple');
    search.articles().first().within(() => {
      cy.contains('a', 'Ver lección').should('be.visible');
      cy.get('button[aria-label^="Guardar en favoritos:"]').should('be.visible');
    });
    cy.document().then(doc => {
      expect(doc.documentElement.scrollWidth).to.be.lte(doc.documentElement.clientWidth + 1);
    });
  });
  it('combina filtros de categoría y etiqueta y los restablece', () => {
    search.open();
    search.category('pronunciation');
    search.tag('fonetica');
    search.articles().should('have.length', 2);
    search.articles().each(article => {
      cy.wrap(article).find('[data-category="pronunciation"]').should('exist');
    });
    cy.get(selectors.search.input).type('pronunciacion');
    search.articles().should('have.length.at.least', 1);
    cy.get(selectors.search.category).select('grammar');
    cy.contains('No encontramos coincidencias').should('be.visible');
    cy.contains('button', 'Restablecer filtros').click();
    cy.get(selectors.search.category).should('have.value', '');
    cy.get(selectors.search.tag).should('have.value', '');
    search.articles().should('have.length.at.least', 1);
  });
  it('abre el catálogo nativo de etiquetas de Docusaurus', () => {
    search.open();
    cy.contains('a', 'Explorar etiquetas').click();
    cy.location('pathname').should('match', /^\/tags\/?$/);
    cy.contains('main a[rel="tag"]', 'Fonética').should('be.visible').click();
    cy.location('pathname').should('include', '/tags/');
    cy.get('main section article > a').first().should('be.visible').and('have.attr', 'href');
    cy.get('main header > a[href*="/tags"]').click();
    cy.location('pathname').should('match', /^\/tags\/?$/);
  });
  it('filtra tiempos verbales de presente en todo el catálogo', () => {
    search.open();
    search.category('verb-tenses');
    search.tag('presente');
    search.articles().should('have.length', 4);
    cy.contains('h2', 'Present Simple —').should('be.visible');
    cy.get(selectors.search.input).type('perfect');
    cy.contains('h2', 'Present Perfect —').should('be.visible');
  });
  it('permite alternar las formas gramaticales en pestañas nativas', () => {
    cy.searchLessons('Present Simple');
    cy.contains('h2', 'Present Simple —').closest('article').contains('a', 'Ver lección').click();
    cy.contains('[role="tab"]', 'Negativa').click().should('have.attr', 'aria-selected', 'true');
    cy.get('[role="tabpanel"]:visible').should('contain.text', "She doesn't work every day.");
    cy.contains('[role="tab"]', 'Interrogativa').click().should('have.attr', 'aria-selected', 'true');
    cy.get('[role="tabpanel"]:visible').should('contain.text', 'Does she work every day?');
    cy.contains('[role="tab"]', 'Afirmativa').click().should('have.attr', 'aria-selected', 'true');
    cy.get('[role="tabpanel"]:visible').should('contain.text', 'She works every day.');
  });
  it('mantiene el orden de las lecciones sin prefijos y muestra etiquetas navegables',()=>{
    cy.visit('/fundamentals');
    cy.get('.elp-lesson-list a').should('have.length',19).each($a=>expect($a.text().trim()).not.to.match(/^\d{2}\s*·/));
    cy.get('.elp-lesson-list a').eq(2).should('contain.text','Matemáticas básicas');
    cy.visit('/verb-tenses/present-simple');
    cy.get('.theme-doc-footer-tags-row a').should('have.length.greaterThan',0).first().should('have.attr','href').and('include','/tags/');
  });
});
