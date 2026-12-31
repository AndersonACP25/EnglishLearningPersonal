import {openLessonTools} from '../support/actions/lessonTools';

// A small layout smoke matrix: avoid screenshots or CSS hash selectors.
const screens = [
  {name:'Mobile-S',width:320,height:568,routes:['/','/buscar','/flashcards','/ejercicios','/traductor','/offline','/exportar','/conjugaciones']},
  {name:'Mobile-M',width:375,height:667,routes:['/en/','/en/buscar','/en/flashcards','/en/traductor','/en/exportar']},
  {name:'Mobile-L',width:425,height:812,routes:['/fundamentals/abecedario','/en/fundamentals/abecedario','/en/offline']},
  {name:'Tablet',width:768,height:1024,routes:['/buscar','/en/traductor']},
  {name:'Desktop',width:1440,height:900,routes:['/en/exportar']}
];
describe('Responsive · páginas sin desbordamiento horizontal',()=>{
  for(const screen of screens){
    it(screen.name+' · '+screen.width+' px',()=>{
      cy.viewport(screen.width,screen.height);
      for(const route of screen.routes){
        cy.visit(route);
        cy.get('main').should('be.visible');
        cy.get('main h1').first().should('be.visible');
        // Retry until the responsive layout has settled. Tables may scroll
        // inside their own containers; only page-wide overflow is prohibited.
        cy.document().should(doc=>{
          const root=doc.documentElement;
          expect(root.scrollWidth,route+' page width').to.be.at.most(root.clientWidth+2);
        });
      }
    });
  }
});

// Expand real reader controls at the narrowest width in both languages.
// Docusaurus reads the persisted theme at initial page load.
describe('Responsive · herramientas de lectura en modo oscuro',()=>{
  for(const {locale,route} of [
    {locale:'es',route:'/verb-tenses/present-simple'},
    {locale:'en',route:'/en/verb-tenses/present-simple'}
  ]){
    it('Mobile-S · '+locale+' · notas, estudio, exportación y resaltados',()=>{
      cy.viewport(320,568);
      cy.visit(route,{onBeforeLoad(win){win.localStorage.setItem('theme','dark');}});
      cy.get('html').should('have.attr','data-theme','dark');
      openLessonTools();
      cy.get('#mis-notas summary').click();
      cy.get('#mis-notas textarea').should('be.visible').and('be.enabled').type('Mobile QA');
      cy.get('#mis-notas textarea').should('have.value','Mobile QA');
      cy.get('[data-testid="lesson-export"] summary').click();
      cy.get('[data-testid="lesson-export"] select').should('be.visible');
      cy.get('#lesson-options [data-highlight-ui] summary').click();
      cy.get('#lesson-options [data-highlight-ui] details').should('have.attr','open');
      cy.get('button[aria-pressed][type="button"]').filter(':visible').filter((_,button)=>['Activar estudio',"Enable study mode"].includes(button.textContent.trim())).should('have.length',1).click();
      cy.get('section[aria-label] input[type="checkbox"]').filter(':visible').should('have.length.at.least',4);
      cy.document().should(doc=>{
        expect(doc.documentElement.scrollWidth,route+' dark expanded reader width').to.be.at.most(doc.documentElement.clientWidth+2);
      });
      cy.get('[data-testid="lesson-tools"]').click().should('have.attr','aria-expanded','false');
      cy.get('#lesson-options').should('not.be.visible');
    });
  }
});
