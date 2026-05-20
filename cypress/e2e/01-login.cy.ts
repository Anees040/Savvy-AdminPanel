/// <reference types="cypress" />

describe('TC-01 to TC-06 | Login Page — Authentication Tests', () => {

  beforeEach(() => {
    // Clear session so each test starts unauthenticated
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit('/login');
    cy.get('[data-cy="login-email"]', { timeout: 15000 })
      .should('be.visible');
  });

  // ── TC-01: Login page structure ──────────────────────────────
  it('TC-01: Login page renders correct title, fields and button', () => {
    // Verify page title
    cy.title().should('eq', 'Savvy School Admin Portal');

    // Verify school branding
    cy.contains('Savvy School').should('be.visible');
    cy.contains('Harram Campus').should('be.visible');
    cy.contains('Welcome Back').should('be.visible');

    // Verify all form elements exist
    cy.get('[data-cy="login-email"]')
      .should('be.visible')
      .and('have.attr', 'type', 'email');

    cy.get('[data-cy="login-password"]')
      .should('be.visible')
      .and('have.attr', 'type', 'password');

    // Verify actual button text from live site
    cy.get('[data-cy="login-submit"]')
      .should('be.visible')
      .and('contain.text', 'Sign In to Portal');

    cy.log('✅ TC-01 PASSED: Login page renders correctly');
  });

  // ── TC-02: Successful login with valid credentials ───────────
  it('TC-02: Valid admin credentials redirect to dashboard', () => {
    cy.get('[data-cy="login-email"]')
      .type(Cypress.env('adminEmail'), { delay: 50 });
    cy.get('[data-cy="login-password"]')
      .type(Cypress.env('adminPassword'), { delay: 50 });
    cy.get('[data-cy="login-submit"]').click();

    // Verify redirect to dashboard
    cy.url({ timeout: 20000 }).should('include', '/dashboard');
    cy.contains('Dashboard', { timeout: 15000 }).should('be.visible');

    cy.log('✅ TC-02 PASSED: Successful login and redirect confirmed');
  });

  // ── TC-03: Data-Driven — invalid credentials from fixture ────
  it('TC-03: Data-driven invalid login attempts from fixture', () => {
    cy.fixture('credentials').then((data) => {
      // Test first invalid credential set
      const invalid = data.invalidSets[0];
      cy.log(`Testing invalid set: ${invalid.label}`);

      cy.get('[data-cy="login-email"]').type(invalid.email, { delay: 30 });
      cy.get('[data-cy="login-password"]').type(invalid.password, { delay: 30 });
      cy.get('[data-cy="login-submit"]').click();

      // Error must appear — check multiple possible error locations
      cy.get('body').then($body => {
        const hasError =
          $body.find('[data-cy="login-error"]').length > 0 ||
          $body.find('[class*="error"]').length > 0 ||
          $body.text().includes('Invalid') ||
          $body.text().includes('incorrect') ||
          $body.text().includes('wrong') ||
          $body.text().includes('failed');

        expect(hasError).to.be.true;
      });

      // Must stay on login page
      cy.url().should('include', '/login');
      cy.log(`✅ TC-03 PASSED: Error shown for "${invalid.label}"`);
    });
  });

  // ── TC-04: Data-Driven — inline array of invalid emails ─────
  // Demonstrates data-driven testing with array/objects in test file
  it('TC-04: Data-driven — inline array of bad credentials', () => {
    const badCredentials = [
      { email: 'nobody@nowhere.com', password: 'pass1234' },
      { email: 'test@test.com',      password: 'abc12345' },
    ];

    // Test first bad credential (avoid multiple full page reloads)
    const cred = badCredentials[0];
    cy.get('[data-cy="login-email"]').type(cred.email, { delay: 40 });
    cy.get('[data-cy="login-password"]').type(cred.password, { delay: 40 });
    cy.get('[data-cy="login-submit"]').click();

    // Should not redirect to dashboard
    cy.wait(5000);
    cy.url().should('include', '/login');
    cy.log('✅ TC-04 PASSED: Invalid credentials kept user on login');
  });

  // ── TC-05: Empty form submission validation ──────────────────
  it('TC-05: Empty form submission shows validation', () => {
    // Click submit without entering anything
    cy.get('[data-cy="login-submit"]').click();

    // Browser HTML5 validation should fire on email field
    cy.get('[data-cy="login-email"]').then(($input) => {
      const isInvalid = !($input[0] as HTMLInputElement).validity.valid;
      expect(isInvalid).to.be.true;
    });

    cy.url().should('include', '/login');
    cy.log('✅ TC-05 PASSED: Empty form blocked by validation');
  });

  // ── TC-06: Protected route redirect ─────────────────────────
  it('TC-06: Unauthenticated access to /dashboard redirects to login', () => {
    cy.visit('/dashboard', { failOnStatusCode: false });
    cy.url({ timeout: 12000 }).should('include', '/login');
    cy.get('[data-cy="login-email"]').should('be.visible');
    cy.log('✅ TC-06 PASSED: Auth guard redirects unauthenticated users');
  });

});
