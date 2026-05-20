import { defineConfig } from 'cypress';
import { addMatchImageSnapshotPlugin } from 'cypress-image-snapshot/plugin';

export default defineConfig({
  e2e: {
    baseUrl: 'https://savvyadminpanel.vercel.app',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 30000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    experimentalStudio: true,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    projectId: 'REPLACE_WITH_YOUR_CYPRESS_CLOUD_PROJECT_ID',
    setupNodeEvents(on, config) {
      addMatchImageSnapshotPlugin(on, config);
      return config;
    },
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    env: {
      adminEmail: 'savvyadmin@gmail.com',
      adminPassword: 'SavvyAdmin!123',
      baseUrl: 'https://savvyadminpanel.vercel.app',
    },
  },
});
