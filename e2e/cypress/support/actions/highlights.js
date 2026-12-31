import {selectors} from '../selectors';
export const highlights={
  panel(){return cy.get(selectors.highlights.panel);},
  open(){cy.get('[data-testid="lesson-tools"]').click();return this.panel().find('summary').click();},
  selectText(text,length){return cy.get('.markdown p').contains(text).then($p=>{
    const node=$p[0].firstChild;
    const doc=$p[0].ownerDocument;
    const range=doc.createRange();
    range.setStart(node,0);range.setEnd(node,length);
    const selection=doc.getSelection();
    selection.removeAllRanges();selection.addRange(range);
    doc.dispatchEvent(new doc.defaultView.Event('selectionchange'));
  });},
  apply(color){return this.panel().contains('button',color).should('be.enabled').click();},
  remove(){return this.panel().contains('button','Eliminar').click();}
};
