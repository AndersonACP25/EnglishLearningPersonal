import {offline} from '../support/actions/offline';
import {selectors} from '../support/selectors';

describe('Gestor offline',()=>{
  it('muestra el gestor bilingüe y calcula recursos con el worker real',()=>{
    cy.visit('/offline');
    cy.contains('h1','Contenido offline').should('be.visible');
    offline.estimate();
    cy.get(selectors.offline.download).should('be.enabled');
    cy.contains('label','Español').find('input').uncheck();
    cy.get(selectors.offline.download).should('be.disabled');
    cy.visit('/en/offline');
    cy.contains('h1','Offline content').should('be.visible');
    offline.estimate();
  });
  it('separa avisos consecutivos en móvil',()=>{
    cy.viewport(390,844);
    cy.visit('/offline',{onBeforeLoad(win){
      Object.defineProperty(win.navigator,'onLine',{configurable:true,get:()=>false});
      cy.stub(win.navigator.storage,'persisted').resolves(false);
      cy.stub(win.navigator.storage,'persist').resolves(true);
    }});
    cy.contains('h1','Contenido offline').should('be.visible');
    cy.contains('button','Solicitar almacenamiento persistente').should('be.enabled').click();
    cy.get('main .alert').should('have.length.at.least',2).then($alerts=>{
      const first=$alerts[0].getBoundingClientRect(),second=$alerts[1].getBoundingClientRect();
      expect(second.top-first.bottom).to.be.greaterThan(0);
    });
  });
  it('avisa de la desconexión y protege la traducción sin perder el texto',()=>{
    cy.visit('/traductor',{onBeforeLoad(win){
      Object.defineProperty(win.navigator,'onLine',{configurable:true,get:()=>false});
    }});
    cy.get(selectors.offline.banner).should('be.visible');
    cy.get(selectors.offline.translator).should('be.visible');
    cy.get('#translation-input').type('Hola');
    cy.contains('button',/^Traducir$/).should('be.disabled');
    cy.window().then(win=>{
      Object.defineProperty(win.navigator,'onLine',{configurable:true,get:()=>true});
      win.dispatchEvent(new win.Event('online'));
    });
    cy.get(selectors.offline.banner).should('not.exist');
    cy.get('#translation-input').should('have.value','Hola');
    cy.contains('button',/^Traducir$/).should('be.enabled');
  });
});
