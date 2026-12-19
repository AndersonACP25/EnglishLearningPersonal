describe('Biblioteca y búsqueda', () => {
  it('muestra el catálogo actualizado y abre el buscador desde la navegación', () => {
    cy.visit('/');
    cy.contains('strong', /^69$/).should('be.visible');
    cy.get('a[href="/buscar"]').filter(':visible').first().click();
    cy.location('pathname').should('match', /^\/buscar\/?$/);
    cy.get('#elp-search').should('be.visible');
    cy.get('section[aria-label="Resultados"] article').should('have.length.at.least', 1);
  });
  it('encuentra resultados sin tildes y abre una lección', () => {
    cy.searchLessons('pronunciacion');
    cy.get('section[aria-label="Resultados"] article').first().find('h2').should('not.be.empty');
    cy.get('section[aria-label="Resultados"] article').first().contains('a', 'Ver lección').then(link => {
      const href = link.attr('href');
      cy.wrap(link).click();
      cy.location('pathname').should('eq', new URL(href, 'http://localhost:3000').pathname);
    });
    cy.get('.markdown').should('be.visible');
  });
  it('busca con sugerencias sin depender de eventos del campo de texto', () => {
    cy.visit('/buscar');
    cy.contains('button', 'Present Simple').should('be.enabled').click();
    cy.get('#elp-search').should('have.value', 'Present Simple');
    cy.get('section[aria-label="Resultados"] article').should('have.length.at.least', 1);
    cy.get('section[aria-label="Resultados"]').should('contain.text', 'Present Simple');
  });
  it('muestra estado vacío y permite limpiar la consulta', () => {
    cy.visit('/buscar');
    cy.get('#elp-search').should('be.enabled').type('zzzzelpnoresultzzzz').should('have.value', 'zzzzelpnoresultzzzz');
    cy.contains('No encontramos coincidencias').should('be.visible');
    cy.contains('button', 'Limpiar').click();
    cy.get('#elp-search').should('have.value', '');
    cy.get('section[aria-label="Resultados"] article').should('have.length.at.least', 1);
  });
  it('guarda un resultado y conserva el favorito tras recarga', () => {
    cy.searchLessons('Present Simple');
    cy.get('section[aria-label="Resultados"] article').first().within(() => {
      cy.get('button[aria-label^="Guardar en favoritos:"]').should('be.enabled').click();
      cy.get('button[aria-pressed="true"]').should('be.visible');
    });
    cy.reload();
    cy.get('#elp-search').should('be.enabled').type('Present Simple').should('have.value', 'Present Simple');
    cy.get('section[aria-label="Resultados"] article').first().within(() => {
      cy.get('button[aria-pressed="true"]').should('be.visible').click();
      cy.get('button[aria-pressed="false"]').should('be.visible');
    });
  });
  it('permite buscar y abrir una lección en móvil', () => {
    cy.viewport(375, 812);
    cy.searchLessons('Present Simple');
    cy.get('section[aria-label="Resultados"] article').first().within(() => {
      cy.contains('a', 'Ver lección').should('be.visible');
      cy.get('button[aria-label^="Guardar en favoritos:"]').should('be.visible');
    });
    cy.document().then(doc => {
      expect(doc.documentElement.scrollWidth).to.be.lte(doc.documentElement.clientWidth + 1);
    });
  });
  it('combina filtros de categoría y etiqueta y los restablece', () => {
    cy.visit('/buscar');
    cy.get('#elp-category').should('be.enabled').select('pronunciation');
    cy.get('#elp-tag').select('fonetica');
    cy.get('section[aria-label="Resultados"] article').should('have.length', 2);
    cy.get('section[aria-label="Resultados"] article').each(article => {
      cy.wrap(article).find('[data-category="pronunciation"]').should('exist');
    });
    cy.get('#elp-search').type('pronunciacion');
    cy.get('section[aria-label="Resultados"] article').should('have.length.at.least', 1);
    cy.get('#elp-category').select('grammar');
    cy.contains('No encontramos coincidencias').should('be.visible');
    cy.contains('button', 'Restablecer filtros').click();
    cy.get('#elp-category').should('have.value', '');
    cy.get('#elp-tag').should('have.value', '');
    cy.get('section[aria-label="Resultados"] article').should('have.length.at.least', 1);
  });
  it('abre el catálogo nativo de etiquetas de Docusaurus', () => {
    cy.visit('/buscar');
    cy.contains('a', 'Explorar etiquetas').click();
    cy.location('pathname').should('match', /^\/tags\/?$/);
    cy.contains('a', 'Fonética').should('be.visible');
  });
  it('filtra tiempos verbales de presente en todo el catálogo', () => {
    cy.visit('/buscar');
    cy.get('#elp-category').should('be.enabled').select('verb-tenses');
    cy.get('#elp-tag').select('presente');
    cy.get('section[aria-label="Resultados"] article').should('have.length', 4);
    cy.contains('h2', '51 · Present Simple').should('be.visible');
    cy.get('#elp-search').type('perfect');
    cy.contains('h2', '53 · Present Perfect').should('be.visible');
  });
  it('permite alternar las formas gramaticales en pestañas nativas', () => {
    cy.searchLessons('Present Simple');
    cy.contains('h2', '51 · Present Simple').closest('article').contains('a', 'Ver lección').click();
    cy.contains('[role="tab"]', 'Negativa').click().should('have.attr', 'aria-selected', 'true');
    cy.get('[role="tabpanel"]:visible').should('contain.text', "She doesn't work every day.");
    cy.contains('[role="tab"]', 'Interrogativa').click().should('have.attr', 'aria-selected', 'true');
    cy.get('[role="tabpanel"]:visible').should('contain.text', 'Does she work every day?');
    cy.contains('[role="tab"]', 'Afirmativa').click().should('have.attr', 'aria-selected', 'true');
    cy.get('[role="tabpanel"]:visible').should('contain.text', 'She works every day.');
  });
});
