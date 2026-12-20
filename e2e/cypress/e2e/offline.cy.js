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
      // Simular únicamente el fallo de comunicación del gestor; no depender
      // de los permisos de persistencia del navegador de CI.
      const original=win.ServiceWorker.prototype.postMessage;
      win.ServiceWorker.prototype.postMessage=function(message,transfer){
        if(message?.type==='ELP_OFFLINE_STATUS'&&transfer?.[0]){
          transfer[0].postMessage({type:'error',message:'Simulated offline status failure'});
          return;
        }
        return original.apply(this,arguments);
      };
    }});
    cy.contains('h1','Contenido offline').should('be.visible');
    cy.contains('main .alert--warning','Sin conexión').should('be.visible');
    cy.contains('main .alert--danger','No se pudo completar la operación').should('be.visible');
    cy.get('main').should($main=>{
      const warning=$main.find('.alert--warning').first()[0].getBoundingClientRect();
      const danger=$main.find('.alert--danger').first()[0].getBoundingClientRect();
      expect(danger.top-warning.bottom,'separación vertical entre avisos').to.be.greaterThan(0);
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
