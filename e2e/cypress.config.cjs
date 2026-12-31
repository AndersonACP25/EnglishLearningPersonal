const {defineConfig} = require('cypress');
module.exports = defineConfig({
  video: false,
  screenshotOnRunFailure: true,
  viewportWidth: 1440,
  viewportHeight: 900,
  retries: {runMode: 0, openMode: 0},
  e2e: {
    baseUrl: 'http://localhost:3000',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    testIsolation: true,
    defaultCommandTimeout: 10000,
    setupNodeEvents(on,config){
      // A separate real HTTP origin is used for offline integration testing.
      // Its server can destroy incoming connections without touching Cypress,
      // the browser's control channel, or any external network.
      const {startOfflineServer}=require('./support/offline-server.cjs');
      let server;
      on('task',{
        'a11y:source'(){return require('axe-core').source;},
        'a11y:report'(report){
          const fs=require('node:fs'),path=require('node:path');
          const dir=path.join(config.projectRoot,'accessibility-reports');
          fs.mkdirSync(dir,{recursive:true});
          if(!/^[a-z0-9-]+$/.test(report.name))throw Error('Invalid audit name');
          fs.writeFileSync(path.join(dir,report.name+'.json'),JSON.stringify(report,null,2));
          console.log('[axe] '+report.name+': '+report.violations.length+' violations, '+report.incomplete.length+' incomplete');
          for(const issue of report.violations)console.log('[axe] '+issue.id+' | '+issue.impact+' | '+issue.nodes.map(node=>node.target.join(' ')).join('; '));
          for(const issue of report.incomplete)console.log('[axe-manual] '+report.name+' | '+issue.id+' | '+issue.nodes.length+' nodes');
          return null;
        },
        async 'offline:start'(){
          if(!server)server=await startOfflineServer(config.projectRoot);
          server.setOffline(false);
          server.setFault(null);
          return server.origin;
        },
        'offline:fault'(fault){
          if(!server)throw Error('Offline test server not started');
          if(fault!==null && (!['hold','fail'].includes(fault.mode)||typeof fault.path!=='string'||!fault.path.startsWith('/')))throw Error('Invalid offline fault');
          server.setFault(fault);return null;
        },
        'offline:network'(down){
          if(!server)throw Error('Offline test server not started');
          server.setOffline(down);
          return null;
        },
      });
      on('after:run',async()=>{if(server)await server.close();});
      return config;
    },
  },
});
