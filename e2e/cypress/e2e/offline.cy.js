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
    cy.contains('label','Inglés').find('input').check().should('be.checked');
    offline.estimate();
    cy.get(selectors.offline.download).should('be.enabled');
    cy.contains('button','Deseleccionar bloques').click();
    cy.get(selectors.offline.download).should('be.disabled');
    cy.contains('label','Fundamentos').find('input').check().should('be.checked');
    offline.estimate();
    cy.get(selectors.offline.download).should('be.enabled');
    cy.visit('/en/offline');
    cy.contains('h1','Offline content').should('be.visible');
    offline.estimate();
  });
  it('separa avisos consecutivos en móvil',()=>{
    cy.viewport(390,844);
    cy.visit('/offline');
    cy.contains('h1','Contenido offline').should('be.visible');
    offline.estimate();
    cy.window().then(win=>{
      const service=win.navigator.serviceWorker;
      const worker=service.controller;
      expect(worker,'worker activo').to.exist;
      const original=worker.postMessage.bind(worker);
      cy.stub(worker,'postMessage').callsFake((message,transfer)=>{
        if(message?.type==='ELP_OFFLINE_STATUS'&&transfer?.[0]){
          transfer[0].postMessage({type:'error',message:'Simulated offline status failure'});
          return;
        }
        return original(message,transfer);
      });
      // Dispatch after hydration, so React's actual listeners receive both changes.
      Object.defineProperty(win.navigator,'onLine',{configurable:true,get:()=>false});
      win.dispatchEvent(new win.Event('offline'));
      service.dispatchEvent(new win.Event('controllerchange'));
    });
    cy.contains('.alert--warning','Sin conexión').should('be.visible');
    cy.contains('.alert--danger','No se pudo completar la operación').should('be.visible');
    cy.contains('.alert--danger','No se pudo completar la operación').should($danger=>{
      const warning=$danger.parent().find('.alert--warning')[0];
      expect(warning,'aviso en el mismo contenedor').to.exist;
      expect($danger[0].getBoundingClientRect().top-warning.getBoundingClientRect().bottom,'separación vertical entre avisos').to.be.greaterThan(0);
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
