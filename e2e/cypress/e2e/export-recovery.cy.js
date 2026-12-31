// Inspect generated Blob contents, not browser download dialogs or the print driver.
function captureDownloads(win,files){
  const create=win.URL.createObjectURL.bind(win.URL);
  cy.stub(win.URL,'createObjectURL').callsFake(blob=>{
    const url=create(blob);
    files.push({blob,url});
    return url;
  });
  const click=win.HTMLAnchorElement.prototype.click;
  cy.stub(win.HTMLAnchorElement.prototype,'click').callsFake(function(){
    const item=files.find(file=>file.url===this.href);
    if(item&&this.download){item.name=this.download;return;}
    return click.call(this);
  });
}
describe('Exportación CORE · integridad y recuperación',()=>{
  it('exporta únicamente las notas visibles en TXT y Markdown sin interpretar texto privado',()=>{
    const files=[];
    const content='Apunte seleccionado\n<script>literal</script>\n```\nFin';
    cy.visit('/cuaderno',{onBeforeLoad(win){
      win.localStorage.setItem('elp-notes-v1:verb-tenses/51-present-simple',JSON.stringify({text:content,updated:100}));
      win.localStorage.setItem('elp-notes-v1:verb-tenses/55-past-simple',JSON.stringify({text:'Apunte excluido',updated:200}));
      captureDownloads(win,files);
    }});
    cy.get('main input[type="search"]').type('seleccionado');
    cy.get('main article').should('have.length',1);
    cy.get('[data-testid="note-export"]').within(()=>{
      cy.contains('button','Texto plano (.txt)').click();
      cy.contains('button','Markdown (.md)').click();
    });
    cy.then(()=>{
      expect(files).to.have.length(2);
      expect(files[0].name).to.match(/^ELP-\d{4}-\d{2}-\d{2}\.txt$/);
      expect(files[1].name).to.match(/^ELP-\d{4}-\d{2}-\d{2}\.md$/);
      expect(files[0].blob.type).to.equal('text/plain;charset=utf-8');
      expect(files[1].blob.type).to.equal('text/markdown;charset=utf-8');
      return Promise.all(files.map(file=>file.blob.text()));
    }).then(([txt,md])=>{
      expect(txt).to.include('Present Simple').and.include(content).and.not.include('Apunte excluido');
      expect(md).to.include('# Mi cuaderno').and.include('Present Simple').and.include('````\n'+content+'\n````').and.not.include('Apunte excluido');
    });
  });
  it('permite reintentar una exportación de lección tras un error HTTP sin perder selección',()=>{
    const files=[];
    cy.visit('/exportar',{onBeforeLoad(win){captureDownloads(win,files);}});
    cy.get('[data-lesson="verb-tenses/51-present-simple"]').check();
    cy.intercept({method:'GET',pathname:'/verb-tenses/present-simple',times:1},{statusCode:503,body:'Unavailable'}).as('failedLesson');
    cy.contains('button','Markdown (.md)').click();
    cy.wait('@failedLesson');
    cy.contains('[role="alert"]','No se pudo iniciar la exportación').should('be.visible');
    cy.get('[data-lesson="verb-tenses/51-present-simple"]').should('be.checked');
    cy.then(()=>expect(files).to.have.length(0));
    cy.contains('button','Markdown (.md)').should('be.enabled').click();
    cy.wrap(files).should(items=>expect(items).to.have.length(1));
    cy.then(()=>{
      expect(files[0].name).to.equal('ELP-seleccion.md');
      return files[0].blob.text();
    }).then(content=>{
      expect(content).to.include('Present Simple').and.include('She works every day.');
    });
    cy.contains('[role="alert"]','No se pudo iniciar la exportación').should('not.exist');
  });
});
