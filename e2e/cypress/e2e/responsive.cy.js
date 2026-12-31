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
