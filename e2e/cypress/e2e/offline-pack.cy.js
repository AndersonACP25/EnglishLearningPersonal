import {offline} from '../support/actions/offline';
import {selectors} from '../support/selectors';
import {flashcards} from '../support/actions/practice';

describe('Paquete offline — integración con servidor real',()=>{
  afterEach(()=>{cy.task('offline:network',false);});
  it('descarga, abre una lección no visitada sin servidor y conserva progreso',()=>{
    cy.task('offline:start').then(origin=>cy.visit(origin+'/offline'));
    offline.estimate();
    // Download through the actual UI and production service worker.
    offline.download();
    offline.pack().should('contain.text','Paquete disponible sin conexión');
    offline.request('ELP_OFFLINE_STATUS').then(pack=>{
      expect(pack.selection.languages).to.deep.eq(['es']);
      expect(pack.resources).to.be.greaterThan(0);
      expect(pack.count).to.be.gte(pack.resources);
    });
    // Stop all HTTP responses from the dedicated origin. The manifest is
    // deliberately never intercepted by the worker, so this proves failure.
    offline.network(true);
    cy.window().then(win=>win.fetch('/offline-manifest.json',{cache:'no-store'}).then(
      ()=>{throw Error('Expected network request to fail');},
      ()=>undefined
    ));
    offline.navigate('/verb-tenses/present-simple');
    cy.location('pathname',{timeout:30000}).should('eq','/verb-tenses/present-simple');
    cy.contains('h1','Present Simple',{timeout:30000}).should('be.visible');
    offline.navigate('/flashcards');
    cy.location('pathname',{timeout:30000}).should('eq','/flashcards');
    flashcards.rateKnown();
    cy.window().should(win=>expect(Object.values(JSON.parse(win.localStorage.getItem('elp-flashcards-v1')||'{}'))).to.include('known'));
    offline.navigate('/offline');
    cy.location('pathname',{timeout:30000}).should('eq','/offline');
    offline.pack().should('be.visible');
    offline.network(false);
    offline.request('ELP_OFFLINE_REMOVE');
    offline.request('ELP_OFFLINE_STATUS').should('eq',null);
    cy.window().should(win=>expect(Object.values(JSON.parse(win.localStorage.getItem('elp-flashcards-v1')||'{}'))).to.include('known'));
  });
});
