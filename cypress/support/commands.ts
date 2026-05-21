/// <reference types="cypress" />

// ─────────────────────────────────────────────────────────────────
// CUSTOM COMMAND 1: loginAsAdmin
// Uses cy.session() for token-based auth persistence.
// This is the Captcha Bypass / Token-Based Auth implementation.
// cy.session() caches the authenticated browser state (cookies +
// localStorage) and restores it in future tests without re-running
// the full login flow — exactly like token-based auth bypass.
// ─────────────────────────────────────────────────────────────────
Cypress.Commands.add('loginAsAdmin', () => {
  const email = Cypress.env('adminEmail');
  const password = Cypress.env('adminPassword');

  cy.session(
    `admin-${email}`,
    () => {
      cy.visit('/login');
      cy.get('input[type="email"]', { timeout: 15000 })
        .should('be.visible')
        .type(email, { delay: 50 });
      cy.get('input[type="password"]')
        .should('be.visible')
        .type(password, { delay: 50 });
      cy.contains('button', 'Sign In to Portal').click();
      cy.url({ timeout: 20000 }).should('include', '/dashboard');
    },
    {
      cacheAcrossSpecs: true,
      validate: () => {
        cy.visit('/dashboard');
        cy.url({ timeout: 15000 }).should('include', '/dashboard');
      },
    }
  );
});

// ─────────────────────────────────────────────────────────────────
// CUSTOM COMMAND 2: navigateTo
// Ensures auth then goes to a page
// ─────────────────────────────────────────────────────────────────
Cypress.Commands.add('navigateTo', (path: string) => {
  cy.loginAsAdmin();
  cy.visit(path);
  cy.url({ timeout: 15000 }).should('include', path);
});

// ─────────────────────────────────────────────────────────────────
// CUSTOM COMMAND 3: verifyPageLoaded
// Checks document ready + main content visible
// ─────────────────────────────────────────────────────────────────
Cypress.Commands.add('verifyPageLoaded', (expectedText: string) => {
  cy.document().its('readyState').should('eq', 'complete');
  // Use :visible to find the text while ignoring hidden mobile headers
  cy.contains(':visible', expectedText, { timeout: 15000 });
});

// ─────────────────────────────────────────────────────────────────
// CUSTOM COMMAND 4: clickSidebarLink
// Reliably clicks a sidebar nav item by its text
// ─────────────────────────────────────────────────────────────────
Cypress.Commands.add('clickSidebarLink', (linkText: string) => {
  cy.get('aside, nav[class*="sidebar"], div[class*="sidebar"]')
    .first()
    .contains(linkText)
    .click();
});

// ─────────────────────────────────────────────────────────────────
// CUSTOM COMMAND 5: searchStudents
// Types in the search box and waits for debounce
// ─────────────────────────────────────────────────────────────────
Cypress.Commands.add('searchStudents', (keyword: string) => {
  cy.get('[data-cy="student-search"]')
    .first()
    .clear()
    .type(keyword, { delay: 80 });
  cy.wait(500); // wait for debounce
});

// ─────────────────────────────────────────────────────────────────
// CUSTOM COMMAND 6: checkToastMessage
// Verifies a toast notification appears with given text
// ─────────────────────────────────────────────────────────────────
Cypress.Commands.add('checkToastMessage', (message: string) => {
  cy.contains(message, { timeout: 8000 }).should('be.visible');
});

// ─────────────────────────────────────────────────────────────────
// CUSTOM COMMAND 7: matchImageSnapshot
// Visual regression using @simonsmith/cypress-image-snapshot plugin.
// On first run creates a baseline image in cypress/snapshots/;
// on subsequent runs compares the new screenshot against the baseline.
// If pixels differ beyond the threshold, the test fails and a
// diff image is saved so you can see exactly what changed.
// ─────────────────────────────────────────────────────────────────
import { addMatchImageSnapshotCommand } from '@simonsmith/cypress-image-snapshot/command';

addMatchImageSnapshotCommand({
  failureThreshold: 0.15,
  failureThresholdType: 'percent',
  customDiffConfig: { threshold: 0.3 },
  capture: 'viewport',
  allowSizeMismatch: true,
});

// Type declarations for our custom commands
// (matchImageSnapshot types come from the plugin itself)
declare global {
  namespace Cypress {
    interface Chainable {
      loginAsAdmin(): Chainable<void>;
      navigateTo(path: string): Chainable<void>;
      verifyPageLoaded(text: string): Chainable<void>;
      clickSidebarLink(text: string): Chainable<void>;
      searchStudents(keyword: string): Chainable<void>;
      checkToastMessage(message: string): Chainable<void>;
    }
  }
}

