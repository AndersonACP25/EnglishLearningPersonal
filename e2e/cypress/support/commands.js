import {search} from './actions/search';
// Only cross-spec workflows become global commands; domain actions remain modules.
Cypress.Commands.add('searchLessons',(query,lang='es')=>{
  search.open(lang);
  search.type(query);
  return search.results(lang).should(section=>{
    expect(section.find('article').length,'results for '+query+' (index: '+section.attr('data-index-count')+')').to.be.greaterThan(0);
  });
});
