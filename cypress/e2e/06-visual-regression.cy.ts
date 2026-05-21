/// <reference types="cypress" />

describe('TC-26 to TC-29 | Visual Regression Testing', () => {
  beforeEach(() => {
    cy.viewport(1280, 800);
  });

  // ── TC-26: Login page visual baseline ────────────────────────
  it('TC-26: Login page visual snapshot matches baseline', () => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit('/login');
    cy.get('[data-cy="login-email"]', { timeout: 15000 })
      .should('be.visible');
    cy.wait(2000); // wait for fonts, images
    cy.matchImageSnapshot('01-login-page');
    cy.log('✅ TC-26 PASSED: Login page visual snapshot taken');
  });

  // ── TC-27: Dashboard visual baseline ─────────────────────────
  it('TC-27: Dashboard visual snapshot matches baseline', () => {
    cy.loginAsAdmin();
    cy.visit('/dashboard');
    cy.get('[data-cy="stat-total"]', { timeout: 15000 })
      .should('be.visible');
    cy.wait(3000); // wait for charts to render
    cy.matchImageSnapshot('02-dashboard-page');
    cy.log('✅ TC-27 PASSED: Dashboard visual snapshot taken');
  });

  // ── TC-28: Students page visual baseline ─────────────────────
  it('TC-28: Students page visual snapshot matches baseline', () => {
    cy.loginAsAdmin();
    cy.visit('/students');
    cy.get('[data-cy="students-table"]', { timeout: 15000 })
      .should('exist');
    cy.wait(2000);
    cy.matchImageSnapshot('03-students-page');
    cy.log('✅ TC-28 PASSED: Students page visual snapshot taken');
  });

  // ── TC-29: Sidebar visual baseline ───────────────────────────
  it('TC-29: Sidebar visual snapshot matches baseline', () => {
    cy.loginAsAdmin();
    cy.visit('/dashboard');
    cy.get('[data-cy="nav-students"]', { timeout: 15000 })
      .should('be.visible');
    cy.wait(1000);
    // Capture sidebar via screenshot
    cy.matchImageSnapshot('04-sidebar');
    cy.log('✅ TC-29 PASSED: Sidebar visual snapshot taken');
  });

});
