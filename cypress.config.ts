import { defineConfig } from 'cypress';
import { addMatchImageSnapshotPlugin } from '@simonsmith/cypress-image-snapshot/plugin';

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
    projectId: '7eje3w',
    setupNodeEvents(on, config) {
      addMatchImageSnapshotPlugin(on);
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
