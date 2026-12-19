import {selectors} from '../selectors';
const s=selectors.search;
export const search = {
  open(lang='es'){return cy.visit(lang==='en'?'/en/buscar':'/buscar');},
  input(){return cy.get(s.input).should('be.enabled');},
  type(query){return this.input().clear().type(query).should('have.value',query);},
  category(value){return cy.get(s.category).should('be.enabled').select(value);},
  tag(value){return cy.get(s.tag).should('be.enabled').select(value);},
  results(lang='es'){return cy.get(s.results(lang));},
  articles(lang='es'){return this.results(lang).find('article');},
  lesson(title,lang='es'){return this.results(lang).contains('h2',title).closest('article');},
};
