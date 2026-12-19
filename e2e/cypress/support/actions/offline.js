import {selectors} from '../selectors';
const s=selectors.offline;
export const offline={
  open(){return cy.visit('/offline');},
  estimate(){return cy.get(s.estimate,{timeout:30000}).should('contain.text','MB');},
  download(){return cy.get(s.download).should('be.enabled').click();},
  pack(){return cy.get(s.pack,{timeout:120000});},
  // Browser worker protocol is used for controlled setup and verification,
  // not as a replacement for the UI download scenario.
  request(type,options={}){
    return cy.window().then({timeout:120000},win=>new Cypress.Promise((resolve,reject)=>{
      const worker=win.navigator.serviceWorker.controller;
      if(!worker){reject(Error('Service worker not controlling page'));return;}
      const channel=new win.MessageChannel();
      const timer=setTimeout(()=>{channel.port1.close();reject(Error('Worker request timed out'));},110000);
      channel.port1.onmessage=event=>{
        const msg=event.data;
        if(msg.type==='progress')return;
        clearTimeout(timer);channel.port1.close();
        if(msg.type==='complete')resolve(msg.data);
        else reject(Error(msg.message));
      };
      worker.postMessage({type,...options},[channel.port2]);
    }));
  },
  network(down){return cy.task('offline:network',down);},
  navigate(path){
    // Full document navigation through the browser, not cy.visit's Node
    // preflight, which cannot reach a stopped/blocked HTTP server.
    return cy.window().then(win=>{win.location.href=path;});
  },
};
