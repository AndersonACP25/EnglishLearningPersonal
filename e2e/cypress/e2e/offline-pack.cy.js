import {offline} from '../support/actions/offline';
import {selectors} from '../support/selectors';
import {flashcards} from '../support/actions/practice';

describe('Paquete offline — integración con servidor real',()=>{
  afterEach(()=>{cy.task('offline:fault',null);cy.task('offline:network',false);});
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
  it('conserva el paquete activo ante fallo de recurso y cancelación de reemplazo',()=>{
    let original;
    let faultPath;
    cy.task('offline:start').then(origin=>cy.visit(origin+'/offline'));
    offline.estimate();
    // Clear a previously retained pack on this isolated test origin, if present.
    offline.request('ELP_OFFLINE_REMOVE');
    cy.reload();
    offline.estimate();
    cy.get(selectors.offline.empty).should('be.visible');
    offline.download();
    offline.pack().should('be.visible');
    offline.request('ELP_OFFLINE_STATUS').then(pack=>{
      expect(pack.selection.languages).to.deep.equal(['es']);
      original=pack;
    });
    cy.window().then(win=>win.fetch('/offline-manifest.json',{cache:'no-store'}).then(response=>response.json())).then(manifest=>{
      const chosen=manifest.entries.filter(entry=>entry.lang==='en'||(entry.lang==='es'&&entry.group==='assets'));
      // The first uncached English resource must not be the first selected entry:
      // cancellation in the UI is enabled only after progress has arrived.
      const index=chosen.findIndex(entry=>entry.lang==='en'&&entry.url.startsWith('/en/')&&chosen.indexOf(entry)>0);
      expect(index,'resource after initial progress').to.be.greaterThan(0);
      faultPath=chosen[index].url;
      cy.task('offline:fault',{mode:'fail',path:faultPath});
    });
    cy.contains('label','Inglés').find('input').check().should('be.checked');
    cy.contains('label','Español').find('input').should('be.checked').uncheck().should('not.be.checked');
    cy.contains('label','Inglés').find('input').should('be.checked');
    offline.estimate();
    offline.download();
    cy.contains('[role="alert"]','No se pudo completar la operación',{timeout:120000}).should('be.visible');
    cy.contains('[role="alert"]','No se pudo completar la operación').find('summary').click();
    cy.contains('[role="alert"]','Invalid resource:').should('be.visible');
    offline.request('ELP_OFFLINE_STATUS').then(pack=>expect(pack).to.deep.equal(original));
    cy.window().then(win=>win.caches.keys()).then(keys=>{
      expect(keys.filter(key=>key.startsWith('elp-pack-v1-'))).to.deep.equal([original.name]);
    });
    cy.then(()=>cy.task('offline:fault',{mode:'hold',path:faultPath}));
    cy.contains('button','Volver a comprobar').click();
    offline.estimate();
    offline.download();
    cy.get(selectors.offline.cancel,{timeout:120000}).should('be.enabled').click();
    cy.contains('[role="status"]','Descarga cancelada. El paquete anterior se conserva.',{timeout:120000}).should('be.visible');
    offline.request('ELP_OFFLINE_STATUS').then(pack=>expect(pack).to.deep.equal(original));
    cy.window().then(win=>win.caches.keys()).then(keys=>{
      expect(keys.filter(key=>key.startsWith('elp-pack-v1-'))).to.deep.equal([original.name]);
    });
    cy.task('offline:fault',null);
    offline.request('ELP_OFFLINE_REMOVE');
    offline.request('ELP_OFFLINE_STATUS').should('eq',null);
  });
});
