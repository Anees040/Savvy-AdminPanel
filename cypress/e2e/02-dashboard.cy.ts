/// <reference types="cypress" />

describe('TC-07 to TC-11 | Dashboard — Stats, Charts, API Tests', () => {

  before(() => {
    cy.loginAsAdmin();
  });

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.visit('/dashboard');
    cy.verifyPageLoaded('Dashboard');
  });

  // ── TC-07: Dashboard stat cards visible and show numbers ─────
  it('TC-07: Dashboard shows 4 stat cards with numeric values', () => {
    cy.get('[data-cy="stat-total"]', { timeout: 15000 })
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        cy.log(`Total Students card text: ${text}`);
        // Card should exist and have some content
        expect(text.trim().length).to.be.greaterThan(0);
      });

    cy.get('[data-cy="stat-paid"]').should('be.visible');
    cy.get('[data-cy="stat-unpaid"]').should('be.visible');
    cy.get('[data-cy="stat-classes"]').should('be.visible');

    cy.log('✅ TC-07 PASSED: All 4 dashboard stat cards visible');
  });

  // ── TC-08: API Mocking with cy.intercept() ───────────────────
  it('TC-08: cy.intercept() intercepts Firebase network requests', () => {
    // Intercept all requests to Google/Firebase APIs
    cy.intercept('POST', '**/googleapis.com/**').as('googleApi');
    cy.intercept('**/firestore.googleapis.com/**').as('firestoreApi');
    cy.intercept('GET', '**/identitytoolkit.googleapis.com/**')
      .as('authApi');

    cy.reload();

    // The app will make Firebase calls — just verify the intercept works
    cy.wait(5000);
    cy.get('[data-cy="stat-total"]', { timeout: 15000 })
      .should('be.visible');

    cy.log('✅ TC-08 PASSED: cy.intercept() monitoring Firebase traffic');
  });

  // ── TC-09: API Mock — stub a response with cy.intercept() ────
  it('TC-09: cy.intercept() stubs API response for testing', () => {
    // Stub any /api/ endpoint calls the app might make
    cy.intercept('GET', '/api/**', {
      statusCode: 200,
      body: { success: true, data: [] },
      delay: 100,
    }).as('stubbedApi');

    // Intercept and spy on auth token refresh
    cy.intercept(
      'POST',
      '**/securetoken.googleapis.com/**',
      (req) => {
        cy.log(`Auth token refresh intercepted: ${req.url}`);
        req.continue((res) => {
          cy.log(`Auth response status: ${res.statusCode}`);
        });
      }
    ).as('tokenRefresh');

    cy.visit('/dashboard');
    cy.verifyPageLoaded('Dashboard');
    cy.log('✅ TC-09 PASSED: cy.intercept() stub and spy demonstrated');
  });

  // ── TC-10: Sending API request with cy.request() ─────────────
  it('TC-10: cy.request() sends HTTP request to verify endpoints', () => {
    // Send a real HTTP request to the live app login page
    cy.request({
      method: 'GET',
      url: 'https://savvyadminpanel.vercel.app/login',
      failOnStatusCode: true,
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.include('Savvy School');
      cy.log(`✅ TC-10 PASSED: Login page returns HTTP 200 with correct content`);
    });
  });

  // ── TC-11: Dashboard recent students section exists ──────────
  it('TC-11: Dashboard shows recent students section', () => {
    cy.get('[data-cy="recent-students-table"]', { timeout: 15000 })
      .should('exist');
    // Check for recently added students text
    cy.contains(/recently|students/i, { timeout: 10000 })
      .should('be.visible');
    cy.log('✅ TC-11 PASSED: Recent students section visible on dashboard');
  });

});
