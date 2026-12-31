import {auditAccessibility} from '../support/actions/accessibility';
import {openLessonTools} from '../support/actions/lessonTools';

describe('Accesibilidad · diagnóstico axe-core',()=>{
  for(const {name,route,theme,width,height} of [
    {name:'home-es-light',route:'/',theme:'light',width:1440,height:900},
    {name:'search-es-dark',route:'/buscar',theme:'dark',width:375,height:812},
    {name:'reader-es-light',route:'/verb-tenses/present-simple',theme:'light',width:1440,height:900},
    {name:'reader-en-dark',route:'/en/verb-tenses/present-simple',theme:'dark',width:375,height:812},
    {name:'flashcards-en-light',route:'/en/flashcards',theme:'light',width:1440,height:900},
    {name:'exercises-es-dark',route:'/ejercicios',theme:'dark',width:375,height:812}
  ]){
    it('genera informe '+name,()=>{
      cy.viewport(width,height);
      cy.visit(route,{onBeforeLoad(win){win.localStorage.setItem('theme',theme);}});
      cy.get('html').should('have.attr','data-theme',theme);
      cy.get('main h1').first().should('be.visible');
      if(name.startsWith('reader-')){
        openLessonTools();
        cy.get('#mis-notas summary').click();
        cy.get('#mis-notas textarea').should('be.enabled');
        cy.get('[data-testid="lesson-export"] summary').click();
        cy.get('.markdown p a:not(.button)').filter(':visible').first().should('have.css','text-decoration-line','underline');
        cy.get('.markdown table').should(tables=>{
          for(const table of tables){
            if(table.scrollWidth>table.clientWidth+1 || table.scrollHeight>table.clientHeight+1)expect(table.tabIndex,'scrollable table tab stop').to.equal(0);
          }
        });
      }
      if(name.startsWith('search-'))cy.get('#elp-search').should('be.enabled').type('Present Simple');
      if(name.startsWith('flashcards-'))cy.get('[data-testid="flashcard-start"]').should('be.enabled');
      if(name.startsWith('exercises-'))cy.get('[data-testid="exercise-type"]').should('be.enabled');
      auditAccessibility(name);
    });
  }
});
