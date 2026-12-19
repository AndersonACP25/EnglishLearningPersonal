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
        async 'offline:start'(){
          if(!server)server=await startOfflineServer(config.projectRoot);
          server.setOffline(false);
          return server.origin;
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
