import {search} from '../support/actions/search';
import {selectors} from '../support/selectors';

const catalogSize=82; // 70 numbered lessons plus 12 index/reference documents.
const copy={
  es:{more:'Mostrar más resultados',count:'resultados'},
  en:{more:'Show more results',count:'results'}
};
const pathsOf=articles=>Array.from(articles,article=>article.querySelector('a[href]').getAttribute('href'));
function more(lang){return search.results(lang).contains('button',copy[lang].more);}
function count(lang,n){return search.results(lang).find('[role="status"]').should('have.text',n+' '+copy[lang].count);}

describe('Buscador CORE · paginación y filtros',()=>{
  for(const lang of ['es','en']){
    it('recorre el catálogo completo sin duplicados · '+lang,()=>{
      search.open(lang);
      search.input();
      search.results(lang).should('have.attr','data-index-count',String(catalogSize));
      count(lang,catalogSize);
      let previous=[];
      for(let limit=15;limit<catalogSize+15;limit+=15){
        const expected=Math.min(limit,catalogSize);
        if(limit>15)more(lang).should('be.enabled').click();
        search.articles(lang).should('have.length',expected).then(articles=>{
          const current=pathsOf(articles);
          expect(current.every(path=>path.startsWith(lang==='en'?'/en/':'/') && (lang==='en'||!path.startsWith('/en/'))),'localized routes').to.equal(true);
          expect(new Set(current).size,'unique result routes').to.equal(expected);
          expect(current.slice(0,previous.length),'previous page preserved').to.deep.equal(previous);
          previous=current;
        });
        count(lang,catalogSize);
      }
      more(lang).should('not.exist');
    });
  }

  it('reinicia el límite al buscar, limpiar o modificar la categoría',()=>{
    search.open();
    search.input();
    search.articles().should('have.length',15);
    more('es').click();
    search.articles().should('have.length',30);
    search.type('zzzzelpnoresultzzzz');
    count('es',0);
    search.articles().should('not.exist');
    more('es').should('not.exist');
    cy.contains('button','Limpiar').click();
    count('es',catalogSize);
    search.articles().should('have.length',15);
    more('es').click();
    search.articles().should('have.length',30);
    search.category('pronunciation');
    search.articles().should('have.length.at.least',1).and('have.length.lessThan',15);
    search.articles().each(article=>cy.wrap(article).find('[data-category="pronunciation"]').should('exist'));
    more('es').should('not.exist');
    search.category('');
    search.articles().should('have.length',15);
    count('es',catalogSize);
  });

  it('aplica la etiqueta de una tarjeta y conserva la consulta al restablecer filtros',()=>{
    search.open();
    search.type('Present Simple');
    let original;
    search.articles().then(articles=>{original=pathsOf(articles);});
    search.category('verb-tenses');
    search.lesson('Present Simple —').contains('button',/^Presente$/).click();
    cy.get(selectors.search.tag).should('have.value','presente');
    cy.get(selectors.search.category).should('have.value','verb-tenses');
    search.input().should('have.value','Present Simple');
    search.articles().should('have.length.at.least',1).and('have.length.at.most',4).each(article=>{
      cy.wrap(article).find('[data-category="verb-tenses"]').should('exist');
      cy.wrap(article).contains('button',/^Presente$/).should('exist');
    });
    cy.contains('button','Restablecer filtros').click();
    cy.get(selectors.search.category).should('have.value','');
    cy.get(selectors.search.tag).should('have.value','');
    search.input().should('have.value','Present Simple').and('be.focused');
    search.articles().should(articles=>expect(pathsOf(articles)).to.deep.equal(original));
  });
});
