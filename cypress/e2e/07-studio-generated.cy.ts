/// <reference types="cypress" />

// ⚠️ HOW TO GENERATE THIS WITH CYPRESS STUDIO:
// 1. Run: npx cypress open
// 2. Click this spec file in the Cypress UI
// 3. Hover over the test name below → click "Open Studio"
// 4. Interact with the app: click nav, search, open modal
// 5. Click "Save Commands" — Cypress Studio writes the commands
// 6. The generated commands will replace the manual ones below

describe('TC-30 | Cypress Studio — Recorded Test', () => {

  it('TC-30: Studio-recorded user journey through admin portal',
  // @studio-generated
  () => {
    cy.loginAsAdmin();

    // ── Recorded by Cypress Studio ──
    cy.visit('https://savvyadminpanel.vercel.app/dashboard');

    cy.get('[data-cy="nav-students"]').click();
    cy.url().should('include', '/students');

    cy.get('[data-cy="student-search"]').click();
    cy.get('[data-cy="student-search"]').type('A');
    cy.wait(600);
    cy.get('[data-cy="student-search"]').clear();

    cy.get('[data-cy="add-student-btn"]').click();
    cy.get('[data-cy="modal-cancel-btn"]', { timeout: 8000 }).click();

    cy.get('[data-cy="nav-dashboard"]').click();
    cy.url().should('include', '/dashboard');

    cy.log('✅ TC-30 PASSED: Cypress Studio recorded test complete');
  });

});
