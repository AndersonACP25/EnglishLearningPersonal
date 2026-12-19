import {selectors} from '../selectors';
const labels={
  es:{start:'Comenzar sesión',reveal:'Mostrar respuesta',known:'Lo recordé',practice:'Comenzar práctica',check:'Comprobar respuesta',next:'Siguiente pregunta'},
  en:{start:'Start session',reveal:'Reveal answer',known:'I remembered',practice:'Start practice',check:'Check answer',next:'Next question'}
};
const button=text=>cy.contains('button',text).should('be.enabled');
export const flashcards={
  start(lang='es'){return button(labels[lang].start).click();},
  reveal(lang='es'){return button(labels[lang].reveal).click();},
  remember(lang='es'){return button(labels[lang].known).click();},
  rateKnown(lang='es'){this.start(lang);this.reveal(lang);return this.remember(lang);}
};
export const exercises={
  chooseType(value){return cy.get(selectors.exercises.type).should('be.enabled').select(value).should('have.value',value);},
  answer(){return cy.get(selectors.exercises.answer);},
  start(lang='es'){return button(labels[lang].practice).click();},
  check(lang='es'){return button(labels[lang].check).click();},
  next(lang='es'){return button(labels[lang].next).click();}
};
export const conjugation={
  verb(value){return cy.get(selectors.conjugation.verb).select(value);},
  person(value){return cy.get(selectors.conjugation.person).select(value);},
  type(value){return cy.get(selectors.conjugation.type).select(value);}
};
