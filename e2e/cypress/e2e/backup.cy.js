describe('Respaldos locales', () => {
  it('previsualiza y conserva los cambios locales salvo confirmación explícita', () => {
    const key = 'elp-notes-v1:verb-tenses/63-conjugaciones';
    const file = {format:'elp-study', version:1, created:Date.now(),
      records:[{key,value:{text:'Nota importada',updated:100}}]};
    cy.visit('/cuaderno', {onBeforeLoad(win) {
      win.localStorage.setItem(key, JSON.stringify({text:'Nota local',updated:200}));
    }});
    cy.get('[data-testid="backup"] summary').click();
    cy.get('[data-testid="backup"] input[type="file"]').selectFile({
      contents:Cypress.Buffer.from(JSON.stringify(file)),fileName:'copia.json',mimeType:'application/json'
    });
    cy.contains('button','Confirmar importación').should('be.disabled');
    cy.get('main article').should('contain.text','Nota local');
    cy.get('[data-testid="backup"] input[type="checkbox"]').check();
    cy.contains('button','Confirmar importación').click();
    cy.get('main article').should('contain.text','Nota importada');
    cy.reload();
    cy.get('main article').should('contain.text','Nota importada');
  });
});

describe('Sincronización manual', () => {
  it('permite elegir la nota recibida y conservar la meta local', () => {
    const key = 'elp-notes-v1:verb-tenses/63-conjugaciones';
    const goal = 'elp-weekly-goal-v1';
    const file = {format:'elp-study', version:1, created:Date.now(), records:[
      {key,value:{text:'Nota del celular',updated:200}},
      {key:goal,value:90}
    ]};
    cy.visit('/cuaderno', {onBeforeLoad(win) {
      win.localStorage.setItem(key, JSON.stringify({text:'Nota de la PC',updated:100}));
      win.localStorage.setItem(goal, '60');
      Object.defineProperty(win.navigator, 'canShare', {configurable:true, value:() => false});
    }});
    cy.get('[data-testid="backup"]').within(() => {
      cy.get('summary').click();
      cy.contains('Compartir respaldo').should('not.exist');
      cy.contains('Descargar respaldo').should('be.visible');
      cy.get('input[type="file"]').selectFile({
        contents:Cypress.Buffer.from(JSON.stringify(file)),fileName:'movil.json',mimeType:'application/json'
      });
      cy.contains('label','Nota de la PC').find('input').should('be.checked');
      cy.contains('label','Nota del celular').find('input').check();
      cy.contains('button','Confirmar importación').click();
    });
    cy.window().then(win => {
      expect(win.localStorage.getItem(goal)).to.equal('60');
      expect(JSON.parse(win.localStorage.getItem(key)).text).to.equal('Nota del celular');
    });
  });

  it('comparte un JSON de estudio solo al solicitarlo', () => {
    const share = cy.stub().resolves();
    cy.visit('/cuaderno', {onBeforeLoad(win) {
      win.localStorage.setItem('elp-weekly-goal-v1', '90');
      win.localStorage.setItem('private-key', 'unrelated');
      Object.defineProperty(win.navigator, 'canShare', {configurable:true, value:() => true});
      Object.defineProperty(win.navigator, 'share', {configurable:true, value:share});
    }});
    cy.get('[data-testid="backup"] summary').click();
    cy.contains('button','Compartir respaldo').should('be.visible').then(() => {
      expect(share).not.to.have.been.called;
    }).click();
    cy.then(() => {
      expect(share).to.have.been.calledOnce;
      const file = share.firstCall.args[0].files[0];
      expect(file.type).to.equal('application/json');
      return file.text();
    }).then(text => {
      expect(text).not.to.include('unrelated');
      expect(JSON.parse(text).records).to.deep.include({key:'elp-weekly-goal-v1',value:90});
    });
  });
});
