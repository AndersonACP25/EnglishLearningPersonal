describe('Gestor offline',()=>{
  it('muestra el gestor bilingüe y calcula recursos con el worker real',()=>{
    cy.visit('/offline');
    cy.contains('h1','Contenido offline').should('be.visible');
    cy.get('[data-testid="offline-estimate"]').should('contain.text','MB');
    cy.get('[data-testid="offline-download"]').should('be.enabled');
    cy.contains('label','Español').find('input').uncheck();
    cy.get('[data-testid="offline-download"]').should('be.disabled');
    cy.visit('/en/offline');
    cy.contains('h1','Offline content').should('be.visible');
    cy.get('[data-testid="offline-estimate"]').should('contain.text','MB');
  });
  it('avisa de la desconexión y protege la traducción sin perder el texto',()=>{
    cy.visit('/traductor',{onBeforeLoad(win){
      Object.defineProperty(win.navigator,'onLine',{configurable:true,get:()=>false});
    }});
    cy.get('[data-testid="connection-banner"]').should('be.visible');
    cy.get('[data-testid="translator-offline"]').should('be.visible');
    cy.get('#translation-input').type('Hola');
    cy.contains('button',/^Traducir$/).should('be.disabled');
    cy.window().then(win=>{
      Object.defineProperty(win.navigator,'onLine',{configurable:true,get:()=>true});
      win.dispatchEvent(new win.Event('online'));
    });
    cy.get('[data-testid="connection-banner"]').should('not.exist');
    cy.get('#translation-input').should('have.value','Hola');
    cy.contains('button',/^Traducir$/).should('be.enabled');
  });
});
