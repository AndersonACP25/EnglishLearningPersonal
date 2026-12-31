import {conjugation,flashcards,exercises} from '../support/actions/practice';
import {search} from '../support/actions/search';
import {selectors} from '../support/selectors';

describe('Internacionalización inicial', () => {
  for (const [prefix, alphabet, ages] of [
    ['', 'Abecedario y sonidos de las letras', 'Categorías de edad en inglés'],
    ['/en', 'The alphabet and letter sounds', 'Age groups in English'],
  ]) {
    it('muestra los títulos sin numeración en ' + (prefix || '/'), () => {
      for (const [route, title] of [['/fundamentals/abecedario', alphabet], ['/vocabulary/age-groups', ages]]) {
        cy.visit(prefix + route);
        cy.get('article h1').should('have.text', title);
        cy.title().should('include', title).and('not.match', /^\d+\s*·/);
      }
      cy.contains('td', 'thirties').should('be.visible');
    });
  }
  it('sirve español e inglés sin modificar las rutas originales', () => {
    cy.visit('/');
    cy.get('html').should('have.attr', 'lang', 'es');
    cy.visit('/en/');
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('a[href="/en/buscar"]').filter(':visible').first().should('contain.text', 'Search').click();
    cy.location('pathname').should('match', /^\/en\/buscar\/?$/);
    cy.get(selectors.search.input).should('be.enabled').type('Present Simple');
    cy.contains('h2', 'Present Simple —').should('be.visible');
    cy.contains('h2', 'Present Simple —').closest('article').contains('a', 'View lesson').click();
    cy.location('pathname').should('match', /^\/en\//);
    cy.get('.markdown').should('be.visible');
    cy.contains('[role="tab"]', 'Negative').click().should('have.attr', 'aria-selected', 'true');
    cy.get('[role="tabpanel"]:visible').should('contain.text', "She doesn't work every day.");
    cy.contains('[role="tab"]', 'Question').click().should('have.attr', 'aria-selected', 'true');
    cy.get('[role="tabpanel"]:visible').should('contain.text', 'Does she work every day?');
    cy.contains('[role="tab"]', 'Affirmative').click().should('have.attr', 'aria-selected', 'true');
    cy.get('[role="tabpanel"]:visible').should('contain.text', 'She works every day.');
  });
  it('conserva la herramienta de flashcards en el segundo idioma', () => {
    cy.visit('/en/flashcards');
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.contains('button', 'Start session').should('be.visible');
  });
  it('muestra la portada inglesa completa y conserva sus enlaces', () => {
    cy.visit('/en/');
    cy.contains('h1', 'Learn English.').should('be.visible');
    cy.contains('h2', 'Learning tools').should('be.visible');
    cy.contains('h2', 'Learning path').should('be.visible');
    cy.contains('strong', /^70$/).should('be.visible');
    cy.contains('a', 'Start learning').click();
    cy.location('pathname').should('match', /^\/en\/fundamentals\/?$/);
  });
  it('presenta el proyecto en inglés y vuelve a la portada localizada', () => {
    cy.visit('/en/acerca');
    cy.contains('h2', 'About the author').should('be.visible');
    cy.contains('strong', 'Anderson Castillo').should('be.visible');
    cy.contains('a', 'Explore lessons').click();
    cy.location('pathname').should('match', /^\/en\/?$/);
    cy.contains('h1', 'Learn English.').should('be.visible');
  });
  it('mantiene accesibles la guía y las referencias localizadas', () => {
    cy.visit('/en/');
    cy.contains('a', 'Study guide and levels').should('have.attr', 'href', '/en/study-guide').click();
    cy.location('pathname').should('match', /^\/en\/study-guide\/?$/);
    cy.get('.markdown').should('be.visible');
    cy.visit('/en/');
    cy.contains('a', 'Reference sources').should('have.attr', 'href', '/en/resources').click();
    cy.location('pathname').should('match', /^\/en\/resources\/?$/);
    cy.get('.markdown').should('be.visible');
    cy.contains('h1','Reference sources for the expansions').should('be.visible');
    cy.get('.markdown a[href^="https://"]').should('have.length',6);
  });
  it('traduce los filtros y comparte favoritos entre idiomas', () => {
    cy.visit('/en/buscar');
    search.category('verb-tenses');
    cy.get('#elp-category option:selected').should('have.text', 'Verb tenses');
    search.tag('presente');
    cy.get('#elp-tag option:selected').should('have.text', 'Present');
    search.articles('en').should('have.length', 4);
    cy.contains('h2', 'Present Simple —').closest('article').find('button[aria-label^="Save to favorites:"]').should('be.enabled').click();
    cy.visit('/favoritos');
    cy.contains('h2', 'Present Simple —').should('be.visible');
    cy.visit('/en/favoritos');
    cy.contains('h1', 'Favorites').should('be.visible');
    cy.contains('h2', 'Present Simple —').closest('article').find('button[aria-label^="Remove from favorites:"]').should('be.enabled').click();
    cy.contains('h2', 'No favorites yet').should('be.visible');
  });
  it('traduce las interfaces de traducción y pronunciación', () => {
    cy.visit('/en/traductor');
    cy.contains('h1', 'Translator').should('be.visible');
    cy.get('#translation-input').type('Hello');
    cy.contains('button', /^Translate$/).should('be.enabled');
    cy.get('button[aria-label="Swap languages"]').click();
    cy.get('#translation-input').should('have.attr', 'lang', 'en');
    cy.visit('/en/pronunciacion-audio');
    cy.contains('h1','Pronunciation lab').should('be.visible');
    cy.get('#cómo-practicar').should('exist');
    cy.contains('h2', 'Listen and repeat').should('be.visible');
    cy.contains('label', 'English text').should('be.visible');
  });
  it('conserva las conjugaciones y traduce sus controles', () => {
    cy.visit('/en/conjugaciones');
    cy.contains('h1', 'Conjugation and verb forms').should('be.visible');
    cy.contains('h3', 'Conjugation comparator').should('be.visible');
    conjugation.verb('write');
    conjugation.person('She');
    conjugation.type('question');
    cy.get('select[id$="-type"] option:selected').should('have.text', 'Interrogative');
    cy.contains('strong', 'Does she write reports?').should('be.visible');
  });
  it('localiza flashcards sin alterar el contenido de las tarjetas', () => {
    cy.visit('/en/flashcards');
    cy.contains('h2', 'Set up your session').should('be.visible');
    flashcards.rateKnown('en');
    cy.window().then(win => expect(Object.values(JSON.parse(win.localStorage.getItem('elp-flashcards-v1') || '{}'))).to.include('known'));
  });
  it('localiza ejercicios y conserva su evaluación', () => {
    cy.visit('/en/ejercicios');
    cy.contains('h1', 'Interactive exercises').should('be.visible');
    exercises.chooseType('fill');
    exercises.start('en');
    exercises.answer().type('zzzzwronganswer');
    exercises.check('en');
    cy.contains('h3', 'Review your answer').should('be.visible');
    exercises.next('en');
    exercises.answer().should('have.value', '');
  });
  it('localiza los controles del modo de estudio', () => {
    cy.visit('/en/fundamentals/numeros');
    cy.get('section[aria-label="Study mode"]').within(() => {
      cy.contains('button', 'Enable study mode').should('be.enabled').click();
      cy.contains('label', 'Hide translations').should('be.visible');
      cy.contains('button', 'Return to reading').click();
      cy.contains('button', 'Enable study mode').should('be.visible');
    });
  });
  it('muestra categorías y etiquetas nativas en inglés', () => {
    cy.visit('/en/study-guide');
    cy.contains('h1', 'Study guide').should('be.visible');
    cy.contains('h2', 'Learning path').should('be.visible');
    cy.get('.theme-doc-sidebar-container').contains('Fundamentals').should('be.visible');
    cy.visit('/en/tags');
    cy.contains('a', 'Phonetics').should('be.visible');
  });
  it('publica novedades traducidas sin cambiar el slug', () => {
    cy.visit('/en/novedades');
    cy.contains('a', 'From personal notes to a learning platform').click();
    cy.location('pathname').should('include', '/en/novedades/de-apuntes-a-plataforma');
    cy.contains('h1', 'From personal notes to a learning platform').should('be.visible');
  });
  it('localiza el filtro lateral y conserva el enlace al cronograma', () => {
    cy.visit('/en/verb-tenses/');
    cy.get('.theme-doc-sidebar-container input[aria-label="Filter lessons in menu"]').should('be.visible').type('55');
    cy.get('.theme-doc-sidebar-container').contains('a', 'Past Simple').should('be.visible')
      .and('have.attr', 'href').and('match', /^\/en\/verb-tenses\/past-simple\/?$/);
    cy.get('.theme-doc-sidebar-container').contains('button', 'Clear').click();
    cy.get('.theme-doc-sidebar-container input[aria-label="Filter lessons in menu"]').should('have.value', '');
    cy.get('.markdown').contains('a', 'supplementary verb tense schedule').click();
    cy.location('pathname').should('match', /^\/en\/study-guide\/?$/);
    cy.location('hash').should('eq', '#cronograma-complementario--tiempos-verbales');
    cy.get('#cronograma-complementario--tiempos-verbales').should('exist');
  });
  it('comparte el progreso de flashcards y preferencias de estudio entre idiomas', () => {
    cy.visit('/en/flashcards');
    flashcards.rateKnown('en');
    cy.visit('/flashcards');
    cy.contains('p', '1 marcada como aprendida en este dispositivo').should('be.visible');
    cy.contains('p', '1 marcada como aprendida en este dispositivo').should('not.contain.text', '1 marcadas como aprendidas');
    cy.visit('/en/fundamentals/numeros');
    cy.get('section[aria-label="Study mode"]').contains('button', 'Enable study mode').should('be.enabled').click();
    cy.visit('/fundamentals/numeros');
    cy.get('section[aria-label="Modo de estudio"]').contains('button', 'Volver a lectura').should('be.visible');
  });
  it('navega entre los dos idiomas desde los enlaces del selector', () => {
    cy.visit('/');
    cy.get('.navbar a[href="/en/"]').first().should('exist');
    cy.get('.navbar a[href="/en/"]').first().click({force:true});
    cy.location('pathname').should('match', /^\/en\/?$/);
    cy.contains('h1', 'Learn English.').should('be.visible');
    cy.get('.navbar a[href="/"]').should('exist');
  });
  it('muestra la fotografía del autor en ambos idiomas', () => {
    for (const route of ['/acerca', '/en/acerca']) {
      cy.visit(route);
      cy.get(selectors.author.photo).scrollIntoView().should('be.visible').and($img => {
        expect($img[0].naturalWidth).to.be.greaterThan(0);
      });
    }
  });
  it('localiza una lección completa y conserva sus ejemplos bilingües',()=>{
    cy.visit('/en/fundamentals/abecedario');
    cy.contains('h1','The alphabet and letter sounds').should('be.visible');
    cy.contains('h2','Learning objectives').should('be.visible');
    cy.get('.markdown').contains('I speak English.').should('exist');
    cy.get('.markdown').contains('Hablo inglés.').should('exist');
    cy.visit('/en/buscar');
    search.type('The alphabet and letter sounds');
    cy.contains('h2','The alphabet and letter sounds').should('be.visible');
    cy.visit('/fundamentals/abecedario');
    cy.contains('h1','Abecedario y sonidos de las letras').should('be.visible');
  });
  it('localiza números y ordinales y conserva navegación entre ambos',()=>{
    cy.visit('/en/fundamentals/numeros');
    cy.contains('h1','Numbers, quantities, decimals and percentages').should('be.visible');
    cy.contains('h2','Numbers from 0 to 20').should('be.visible');
    cy.get('.markdown').contains('a','ordinal numbers lesson').should('have.attr','href','/en/fundamentals/ordinales').click();
    cy.location('pathname').should('eq','/en/fundamentals/ordinales');
    cy.contains('h1','Ordinal numbers').should('be.visible');
    cy.get('.markdown').contains('td','twenty-first').should('exist');
    cy.visit('/fundamentals/ordinales');
    cy.contains('h1','Números ordinales').should('be.visible');
  });
  it('localiza las lecciones de fechas y horarios y conserva su navegación',()=>{
    cy.visit('/en/fundamentals/fechas');
    cy.contains('h1','Days, months, years and dates').should('be.visible');
    cy.contains('h2','Days of the week').should('be.visible');
    cy.get('.markdown').contains('td','Monday').should('exist');
    cy.get('.markdown').contains('a','Time, duration and schedules').should('have.attr','href','/en/fundamentals/hora').click();
    cy.location('pathname').should('eq','/en/fundamentals/hora');
    cy.contains('h1','Time, duration and schedules').should('be.visible');
    cy.get('.markdown').contains('td','a quarter past three').should('exist');
    cy.visit('/fundamentals/hora');
    cy.contains('h1','La hora, duración y agenda').should('be.visible');
  });
  it('localiza correo electrónico y conserva los caracteres y la navegación',()=>{
    cy.visit('/en/fundamentals/correo');
    cy.contains('h1','Email and special characters').should('be.visible');
    cy.get('.markdown').contains('td','dollar sign').should('exist');
    cy.get('.markdown').contains('a','The alphabet and letter sounds').first().should('have.attr','href','/en/fundamentals/abecedario');
    cy.visit('/en/fundamentals');
    cy.get('.markdown').find('a[href="/en/fundamentals/correo"]').should('be.visible').and('have.text','Email and characters').click();
    cy.contains('h1','Email and special characters').should('be.visible');
    cy.visit('/fundamentals');
    cy.get('.markdown').find('a[href="/fundamentals/correo"]').should('be.visible').and('have.text','Correo electrónico y caracteres').click();
    cy.contains('h1','Correo electrónico y caracteres').should('be.visible');
  });
  it('localiza pronombres y conserva ejemplos bilingües',()=>{
    cy.visit('/en/fundamentals/pronombres');
    cy.contains('h1','Personal and indefinite pronouns').should('be.visible');
    cy.get('.markdown').contains('td','Everyone is ready.').should('exist');
    cy.get('.markdown').contains('td','Todos están listos.').should('exist');
    cy.visit('/fundamentals/pronombres');
    cy.contains('h1','Pronombres personales e indefinidos').should('be.visible');
  });
  it('conserva las doce lecciones y abre la lección 65 en ambos idiomas', () => {
    for (const [prefix, label] of [
      ['', 'To, Have To y Want To — Infinitivo, obligación y deseo'],
      ['/en', 'To, Have To and Want To — Infinitives, obligations and wishes'],
    ]) {
      const section = prefix + '/present-communication';
      const lesson = section + '/to-have-to-want-to';
      cy.visit(section);
      cy.get('.markdown .elp-lesson-list a').should('have.length', 12);
      cy.get('.markdown .elp-lesson-list').find('a[href="' + lesson + '"]').should('have.text', label).click();
      cy.location('pathname').should('be.oneOf', [lesson, lesson + '/']);
      cy.get('article h1').should('contain.text', label);
    }
  });
  it('abre la lección 29 desde el índice de pronunciación en ambos idiomas', () => {
    for (const [prefix, label] of [
      ['', 'Vocales juntas dentro de una palabra y entre palabras'],
      ['/en', 'Vowel combinations within and across words'],
    ]) {
      const section = prefix + '/pronunciation';
      const lesson = section + '/vocales-juntas';
      cy.visit(section);
      cy.get('.markdown .elp-lesson-list a').should('have.length', 2);
      cy.get('.markdown .elp-lesson-list').find('a[href="' + lesson + '"]').should('have.text', label).click();
      cy.location('pathname').should('be.oneOf', [lesson, lesson + '/']);
      cy.get('article h1').should('contain.text', label);
    }
  });
  it('localiza los índices auxiliares y preserva enlaces y anclas',()=>{
    cy.visit('/en/practice');
    cy.contains('h1','Practice').should('be.visible');
    cy.get('.markdown a[href="/en/pronunciacion-audio"]').should('have.text','Pronunciation lab').click();
    cy.location('pathname').should('match',/^\/en\/pronunciacion-audio\/?$/);
    cy.contains('h1','Pronunciation lab').should('be.visible');
    for(const [route,title,count] of [
      ['/en/professional-english','Professional English and practice',3],
      ['/en/vocabulary','Everyday vocabulary',10],
    ]){
      cy.visit(route);
      cy.contains('h1',title).should('be.visible');
      cy.get('.markdown .elp-lesson-list a').should('have.length',count).each(link=>{
        expect(link.attr('href')).to.match(/^\/en\//);
      });
      cy.get('#lecciones-disponibles').should('exist');
    }
    cy.get('.markdown a[href="/en/vocabulary/46-100-palabras#learning-plan--cronograma-de-diez-sesiones"]').click();
    cy.location('hash').should('eq','#learning-plan--cronograma-de-diez-sesiones');
    cy.get('#learning-plan--cronograma-de-diez-sesiones').should('exist');
  });
});
