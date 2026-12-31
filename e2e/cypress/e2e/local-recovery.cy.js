import {openLessonTools} from '../support/actions/lessonTools';
import {highlights} from '../support/actions/highlights';
import {search} from '../support/actions/search';

const present='/verb-tenses/present-simple';
const past='/verb-tenses/past-simple';
const noteA='elp-notes-v1:verb-tenses/51-present-simple';
const noteB='elp-notes-v1:verb-tenses/55-past-simple';
const progressA='elp-progress-v1:verb-tenses/51-present-simple';
const progressB='elp-progress-v1:verb-tenses/55-past-simple';

describe('Persistencia CORE · aislamiento y recuperación',()=>{
  it('no sobrescribe una nota modificada externamente ni elimina un borrador vacío',()=>{
    const original={text:'Nota original',updated:100};
    const external={text:'Nota de otra pestaña',updated:200};
    const other={text:'Nota de pasado',updated:300};
    cy.visit(present,{onBeforeLoad(win){
      win.localStorage.setItem(noteA,JSON.stringify(original));
      win.localStorage.setItem(noteB,JSON.stringify(other));
    }});
    openLessonTools();
    cy.get('#mis-notas summary').click();
    cy.get('#mis-notas textarea').should('have.value',original.text).clear();
    cy.get('#mis-notas [role="status"]').should('contain.text','Borrador vacío');
    cy.window().then(win=>{
      expect(JSON.parse(win.localStorage.getItem(noteA))).to.deep.equal(original);
      win.localStorage.setItem(noteA,JSON.stringify(external));
    });
    cy.get('#mis-notas textarea').type('Mi borrador');
    cy.get('#mis-notas [role="status"]').should('contain.text','La nota cambió en otra pestaña');
    cy.get('#mis-notas textarea').should('have.value','Mi borrador');
    cy.window().should(win=>{
      expect(JSON.parse(win.localStorage.getItem(noteA))).to.deep.equal(external);
      expect(JSON.parse(win.localStorage.getItem(noteB))).to.deep.equal(other);
    });
    cy.visit('/cuaderno');
    cy.get('main article').should('have.length',2);
    cy.contains('main article',external.text).should('be.visible');
    cy.contains('main article',other.text).should('be.visible');
  });

  it('aísla una nota corrupta y conserva la nota válida sin sobrescribir datos',()=>{
    const broken='{invalid';
    const valid={text:'Apunte válido de pasado',updated:100};
    cy.visit('/cuaderno',{onBeforeLoad(win){
      win.localStorage.setItem(noteA,broken);
      win.localStorage.setItem(noteB,JSON.stringify(valid));
    }});
    cy.contains('[role="alert"]','No se pudieron cargar todas las notas').should('be.visible');
    cy.get('main article').should('have.length',1).and('contain.text',valid.text);
    cy.visit(present);
    openLessonTools();
    cy.get('#mis-notas summary').click();
    cy.get('#mis-notas textarea').should('be.disabled');
    cy.get('#mis-notas [role="status"]').should('contain.text','No se pudo leer o guardar la nota');
    cy.visit(past);
    openLessonTools();
    cy.get('#mis-notas summary').click();
    cy.get('#mis-notas textarea').should('be.enabled').and('have.value',valid.text);
    cy.window().should(win=>{
      expect(win.localStorage.getItem(noteA)).to.equal(broken);
      expect(JSON.parse(win.localStorage.getItem(noteB))).to.deep.equal(valid);
    });
  });

  it('recupera favoritos corruptos y permite guardar y quitar un favorito nuevo',()=>{
    cy.visit('/favoritos',{onBeforeLoad(win){win.localStorage.setItem('elp-favorites-v1','{invalid');}});
    cy.contains('h2','Aún no tienes favoritos').should('be.visible');
    cy.contains('[role="status"]','Los cambios pueden no conservarse').should('be.visible');
    search.open();
    search.type('Present Simple');
    search.lesson('Present Simple —').find('button[aria-pressed="false"]').should('be.enabled').click();
    cy.visit('/favoritos');
    cy.get('main article').should('have.length',1).and('contain.text','Present Simple');
    cy.window().should(win=>{
      const items=JSON.parse(win.localStorage.getItem('elp-favorites-v1'));
      expect(items).to.have.length(1);
      expect(items[0].id).to.equal('lesson:'+present);
    });
    cy.get('main article button[aria-pressed="true"]').click();
    cy.contains('h2','Aún no tienes favoritos').should('be.visible');
    cy.reload();
    cy.contains('h2','Aún no tienes favoritos').should('be.visible');
  });

  it('ignora progreso corrupto y permite recuperar solo la lección afectada',()=>{
    const valid={status:'done',updated:100};
    cy.visit('/progreso',{onBeforeLoad(win){
      win.localStorage.setItem(progressA,'{invalid');
      win.localStorage.setItem(progressB,JSON.stringify(valid));
    }});
    cy.contains('[role="alert"]','No se pudo leer o guardar parte del progreso').should('be.visible');
    cy.get('[data-testid="progress-count"]').should('have.text','1 / 70');
    cy.visit(present);
    cy.get('[data-testid="lesson-status"]').should('have.value','pending').select('done');
    cy.visit('/progreso');
    cy.get('[data-testid="progress-count"]').should('have.text','2 / 70');
    cy.contains('[role="alert"]','No se pudo leer o guardar parte del progreso').should('not.exist');
    cy.window().should(win=>{
      expect(JSON.parse(win.localStorage.getItem(progressA)).status).to.equal('done');
      expect(JSON.parse(win.localStorage.getItem(progressB))).to.deep.equal(valid);
    });
  });

  it('recupera resaltados corruptos sin trasladar selecciones entre lecciones',()=>{
    cy.visit(present,{onBeforeLoad(win){win.localStorage.setItem('elp-highlights-v1','{invalid');}});
    highlights.open();
    highlights.panel().find('summary').should('contain.text','0 resaltados');
    highlights.selectText('El presente simple es una de las estructuras',18);
    highlights.apply(/^Amarillo$/);
    highlights.panel().find('summary').should('contain.text','1 resaltado');
    cy.visit(past);
    highlights.open();
    highlights.panel().find('summary').should('contain.text','0 resaltados');
    cy.visit(present);
    highlights.open();
    highlights.panel().contains('El presente simple').should('be.visible');
    highlights.panel().find('summary').should('contain.text','1 resaltado');
    cy.window().should(win=>expect(win.CSS.highlights.get('elp-yellow').size).to.be.greaterThan(0));
  });
});
