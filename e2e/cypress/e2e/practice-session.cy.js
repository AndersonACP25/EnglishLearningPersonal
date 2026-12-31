import {flashcards,exercises} from '../support/actions/practice';
import {selectors} from '../support/selectors';

describe('Práctica CORE · sesiones completas y recuperación',()=>{
  it('bloquea una sesión de repaso vacía y conserva una valoración de repaso',()=>{
    cy.visit('/flashcards');
    cy.get(selectors.flashcards.start).should('be.enabled');
    cy.contains('label','Solo tarjetas marcadas para repasar').find('input').check();
    cy.contains('[role="status"]','0 tarjetas disponibles').should('be.visible');
    cy.get(selectors.flashcards.start).should('be.disabled');
    cy.contains('label','Solo tarjetas marcadas para repasar').find('input').uncheck();
    flashcards.start();
    cy.get('main h2[lang="en"]').invoke('text').then(word=>{
      flashcards.reveal();
      cy.contains('button','Necesito repasar').click();
      cy.get(selectors.flashcards.reveal).should('be.visible');
      cy.window().should(win=>{
        expect(Object.values(JSON.parse(win.localStorage.getItem('elp-flashcards-v1')))).to.deep.equal(['review']);
      });
      cy.reload();
      cy.get(selectors.flashcards.start).should('be.enabled');
      cy.contains('label','Solo tarjetas marcadas para repasar').find('input').check();
      cy.contains('[role="status"]','1 tarjeta disponible').should('be.visible');
      flashcards.start();
      cy.get('main h2[lang="en"]').should('have.text',word);
      flashcards.reveal();
      cy.get(selectors.flashcards.known).click();
      cy.contains('h2','¡Sesión completada!').should('be.visible');
      cy.contains('strong','1 de 1').should('be.visible');
      cy.contains('p','0 para repasar.').should('be.visible');
      cy.contains('button','Repetir sesión').click();
      cy.get('main h2[lang="en"]').should('have.text',word);
      cy.get(selectors.flashcards.answer).should('not.exist');
      cy.get('progress[aria-label="Progreso de sesión"]').should('have.attr','value','0');
      cy.contains('button','Terminar sesión').click();
      cy.get(selectors.flashcards.start).should('be.disabled');
      cy.contains('[role="status"]','0 tarjetas disponibles').should('be.visible');
    });
  });
  it('recupera valoraciones corruptas y respeta la dirección español a inglés',()=>{
    cy.visit('/flashcards',{onBeforeLoad(win){win.localStorage.setItem('elp-flashcards-v1','{invalid');}});
    cy.get(selectors.flashcards.start).should('be.enabled');
    cy.contains('label','Categoría').find('select').should(select=>{
      const values=Array.from(select[0].options,option=>option.value);
      expect(values.length,'individual vocabulary categories').to.be.greaterThan(2);
      expect(values).not.to.include('[object Set]');
      expect(new Set(values).size).to.equal(values.length);
    });
    cy.contains('label','Dirección').find('select').select('es-en');
    flashcards.start();
    cy.get('main h2[lang="es"]').should('not.be.empty');
    cy.get(selectors.flashcards.answer).should('not.exist');
    flashcards.reveal();
    cy.get(selectors.flashcards.answer).find('h3[lang="en"]').should('not.be.empty');
    flashcards.remember();
    cy.window().should(win=>{
      expect(Object.values(JSON.parse(win.localStorage.getItem('elp-flashcards-v1')))).to.deep.equal(['known']);
    });
  });
  it('restablece el tipo de ejercicio al cambiar a una categoría incompatible',()=>{
    cy.visit('/ejercicios');
    exercises.chooseType('choice');
    // Scope to the category control, not a substring of the label/option text.
    const normalize=value=>value.normalize('NFD').replace(/\p{M}/gu,'').trim().toLowerCase();
    cy.get(selectors.exercises.category).should('have.length',1).and('be.enabled').then(select=>{
      const options=Array.from(select[0].options).map(option=>({value:option.value,label:option.textContent}));
      expect(options.map(option=>normalize(option.value)), 'individual category values').to.deep.equal(['','gramatica','vocabulario','traduccion']);
      const matches=options.filter(option=>normalize(option.value)==='traduccion');
      expect(matches,'translation category; actual options: '+JSON.stringify(options)).to.have.length(1);
      cy.get(selectors.exercises.category).select(matches[0].value);
    });
    cy.get(selectors.exercises.category).should(select=>expect(normalize(select.val())).to.equal('traduccion'));
    cy.get(selectors.exercises.type).should('have.value','');
    cy.get(selectors.exercises.type).find('option[value="choice"]').should('have.prop','disabled',true);
    cy.get(selectors.exercises.type).find('option[value="fill"]').should('have.prop','disabled',true);
    cy.get(selectors.exercises.type).find('option[value="translation"]').should('have.prop','disabled',false);
    cy.contains('[role="status"]','8 preguntas disponibles · 8 en esta sesión').should('be.visible');
    exercises.start();
    cy.get('progress[aria-label="Progreso de práctica"]').should('have.attr','max','8');
    exercises.answer().should('be.visible');
    cy.contains('button','Comprobar respuesta').should('be.disabled');
    exercises.answer().type('   ');
    cy.contains('button','Comprobar respuesta').should('be.disabled');
    cy.contains('button','Terminar práctica').click();
    cy.contains('button','Comenzar práctica').should('be.enabled');
  });
  it('calcula una sesión mixta de cinco respuestas y repasa solo el error',()=>{
    // Independent expected answers for the ten fill prompts in the current bank.
    // Do not import isCorrect or derive expectations from the production evaluator.
    const answers={
      'They ___ ready. (to be)':'are',
      '___ you work here? (do)':'do',
      'Yesterday I ___ (write) a report.':'wrote',
      'She has ___ (choose) the tool.':'chosen',
      'They have ___ (send) the logs.':'sent',
      'They had already ___ (leave) when I arrived.':'left',
      'Reunión en inglés:':'meeting',
      'Mejorar en inglés:':'improve',
      'Habilidad en inglés:':'skill',
      'Aeropuerto en inglés:':'airport'
    };
    let mistake;
    cy.visit('/ejercicios');
    exercises.chooseType('fill');
    cy.contains('label','Preguntas').find('select').select('5');
    exercises.start();
    for(let i=0;i<5;i++){
      cy.get('main fieldset legend h2').should('be.visible').invoke('text').then(prompt=>{
        expect(answers,prompt).to.have.property(prompt);
        if(i===0)mistake=prompt;
        exercises.answer().should('have.value','').type(i===0?'zzzzwrong':'  '+answers[prompt].toUpperCase()+'  ');
        exercises.check();
        cy.contains('h3',i===0?'Revisa tu respuesta':'¡Correcto!').should('be.visible');
        cy.get('main fieldset').should('be.disabled');
        cy.get('progress[aria-label="Progreso de práctica"]').should('have.attr','value',String(i+1));
        if(i===4)cy.contains('button','Ver resultado').click();
        else exercises.next();
      });
    }
    cy.contains('h2','¡Práctica completada!').should('be.visible');
    cy.contains('p',/^80%$/).should('be.visible');
    cy.contains('p','4 de 5 respuestas coinciden con las soluciones.').should('be.visible');
    cy.get('main article').should('have.length',1).then(article=>expect(article.text()).to.include(mistake));
    cy.contains('button','Repasar errores').click();
    cy.get('progress[aria-label="Progreso de práctica"]').should('have.attr','max','1');
    cy.get('main fieldset legend h2').then(h=>expect(h.text()).to.equal(mistake));
    cy.then(()=>{exercises.answer().type(answers[mistake]);});
    exercises.check();
    cy.contains('h3','¡Correcto!').should('be.visible');
    cy.contains('button','Ver resultado').click();
    cy.contains('p',/^100%$/).should('be.visible');
    cy.contains('button','Repasar errores').should('not.exist');
    cy.contains('button','Nueva práctica').click();
    cy.contains('button','Comenzar práctica').should('be.enabled');
  });
});
