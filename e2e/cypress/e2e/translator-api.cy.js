import {selectors} from '../support/selectors';

const memory='https://api.mymemory.translated.net/get*';
const dictionary='https://api.dictionaryapi.dev/api/v2/entries/en/*';
const headers={'access-control-allow-origin':'*'};
const success=text=>({responseStatus:200,responseData:{translatedText:text}});
const input=()=>cy.get(selectors.translator.input).should('be.enabled');
const submit=()=>cy.get(selectors.translator.submit);
const output=()=>cy.get(selectors.translator.output);
function mockMemory(body,statusCode=200){
  return cy.intercept('GET',memory,{statusCode,headers,body});
}
function mockDictionary(body,statusCode=200){
  return cy.intercept('GET',dictionary,{statusCode,headers,body});
}

describe('Traductor CORE · servicios controlados',()=>{
  beforeEach(()=>{
    // Default responses prevent accidental traffic to live services.
    mockMemory({responseStatus:500},503);
    mockDictionary([],404);
  });

  it('traduce una palabra, deduplica IPA y revierte dirección con el resultado',()=>{
    mockMemory(success('hello')).as('translateWord');
    mockDictionary([{phonetic:'/həˈləʊ/',phonetics:[{text:'/həˈləʊ/'},{text:'/həˈloʊ/'},{}]}]).as('dictionaryWord');
    cy.visit('/traductor');
    input().type('hola');
    cy.get('@translateWord.all').should('have.length',0);
    submit().click();
    cy.wait('@translateWord').then(({request})=>{
      const params=new URL(request.url).searchParams;
      expect(params.get('q')).to.equal('hola');
      expect(params.get('langpair')).to.equal('es|en');
    });
    cy.wait('@dictionaryWord').its('request.url').should('include','/en/hello');
    output().should('have.text','hello').and('have.attr','aria-busy','false');
    cy.contains('p','IPA:').should('have.text','IPA: /həˈləʊ/ · /həˈloʊ/');
    mockMemory(success('hola')).as('reverse');
    cy.get('button[aria-label="Intercambiar idiomas"]').click();
    input().should('have.value','hello').and('have.attr','lang','en');
    output().should('have.attr','lang','es').and('contain.text','Traducción');
    submit().click();
    cy.wait('@reverse').then(({request})=>expect(new URL(request.url).searchParams.get('langpair')).to.equal('en|es'));
    output().should('have.text','hola');
  });

  it('muestra una traducción aunque el diccionario no esté disponible',()=>{
    mockMemory(success('meeting')).as('word');
    mockDictionary({title:'No Definitions Found'},404).as('missingIPA');
    cy.visit('/en/traductor');
    input().type('reunión');
    submit().click();
    cy.wait('@word');
    cy.wait('@missingIPA');
    output().should('have.text','meeting').and('have.attr','aria-busy','false');
    cy.contains('IPA is not available for this request').should('be.visible');
    cy.get('main form [role="alert"]').should('not.exist');
  });

  it('recupera error HTTP y respuesta inválida sin perder el texto',()=>{
    mockMemory({},503).as('unavailable');
    cy.visit('/traductor');
    input().type('hola mundo');
    submit().click();
    cy.wait('@unavailable');
    cy.contains('[role="alert"]','El servicio de traducción no está disponible.').should('be.visible');
    input().should('have.value','hola mundo');
    mockMemory({responseStatus:200,responseData:{translatedText:null}}).as('invalid');
    submit().should('be.enabled').click();
    cy.wait('@invalid');
    cy.contains('[role="alert"]','No se pudo traducir.').should('be.visible');
    mockMemory(success('Hello &amp; welcome')).as('retry');
    submit().should('be.enabled').click();
    cy.wait('@retry');
    output().should('have.text','Hello & welcome');
    input().should('have.value','hola mundo');
    cy.get('main form [role="alert"]').should('not.exist');
  });

  it('impide superar 500 bytes UTF-8 y permite limpiar sin enviar solicitudes',()=>{
    mockMemory(success('unused')).as('limit');
    cy.visit('/traductor');
    submit().should('be.disabled');
    input().type('   ');
    submit().should('be.disabled');
    // React controlled fields require real typing; use a single paste-like native input event.
    cy.window().then(win=>{
      const field=win.document.querySelector('#translation-input');
      const set=Object.getOwnPropertyDescriptor(win.HTMLTextAreaElement.prototype,'value').set;
      set.call(field,'é'.repeat(250));
      field.dispatchEvent(new win.Event('input',{bubbles:true}));
    });
    cy.get(selectors.translator.limit).should('have.text','500/500 bytes');
    submit().should('be.enabled');
    input().type('é');
    cy.get(selectors.translator.limit).should('have.text','502/500 bytes');
    submit().should('be.disabled');
    cy.contains('Reduce el texto a 500 bytes.').should('be.visible');
    cy.get('button[aria-label="Borrar texto"]').click();
    input().should('have.value','').and('be.focused');
    submit().should('be.disabled');
    cy.get('@limit.all').should('have.length',0);
  });

  it('informa timeout y permite reintentar sin depender del reloj real',()=>{
    // A delayed response cannot win against the request's own 15 s abort.
    cy.intercept('GET',memory,{statusCode:200,headers,body:success('obsolete response'),delay:2000}).as('delayedTranslation');
    cy.visit('/traductor');
    input().type('buenos días');
    cy.clock(Date.now(),['setTimeout','clearTimeout']);
    submit().click();
    output().should('have.attr','aria-busy','true');
    cy.tick(15001);
    cy.contains('[role="alert"]','La consulta tardó demasiado. Intenta nuevamente.').should('be.visible');
    input().should('have.value','buenos días');
    mockMemory(success('Good morning')).as('retry');
    submit().should('be.enabled').click();
    cy.wait('@retry');
    output().should('have.text','Good morning').and('have.attr','aria-busy','false');
    cy.get('main form [role="alert"]').should('not.exist');
  });
});
