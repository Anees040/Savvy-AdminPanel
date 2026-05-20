/// <reference types="cypress" />

describe('TC-12 to TC-14 | Sidebar Navigation Tests', () => {

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.visit('/dashboard');
    cy.verifyPageLoaded('Dashboard');
  });

  // ── TC-12: Sidebar links navigate to correct pages ────────────
  it('TC-12: All sidebar navigation links work correctly', () => {
    const navItems = [
      { cy: 'nav-students',  url: '/students',  text: 'Student Database'     },
      { cy: 'nav-classes',   url: '/classes',   text: 'Class Management'     },
      { cy: 'nav-fees',      url: '/fees',      text: 'Financial Tracking'   },
      { cy: 'nav-reports',   url: '/reports',   text: 'Reports'              },
      { cy: 'nav-settings',  url: '/settings',  text: 'System Administration'},
    ];

    navItems.forEach(({ cy: dataCy, url, text }) => {
      cy.get(`[data-cy="${dataCy}"]`).click();
      cy.url({ timeout: 12000 }).should('include', url);
      cy.contains(text, { timeout: 10000 }).should('be.visible');
      cy.log(`  ✓ ${text} page loaded at ${url}`);
      // Go back to dashboard for next iteration
      cy.get('[data-cy="nav-dashboard"]').click();
      cy.url({ timeout: 10000 }).should('include', '/dashboard');
    });

    cy.log('✅ TC-12 PASSED: All 5 nav links work correctly');
  });

  // ── TC-13: Active state highlights current page ───────────────
  it('TC-13: Active sidebar item is visually highlighted', () => {
    // Currently on dashboard — verify dashboard is active
    cy.get('[data-cy="nav-dashboard"]').then(($el) => {
      const classes = $el.attr('class') || '';
      const style = $el.attr('style') || '';
      // Check it has some active styling
      const isActive = 
        classes.includes('active') || 
        classes.includes('bg-') ||
        classes.includes('text-white') ||
        style.includes('background') ||
        $el.css('background-color') !== 'rgba(0, 0, 0, 0)';
      expect(isActive).to.be.true;
    });
    cy.log('✅ TC-13 PASSED: Active sidebar item is highlighted');
  });

  // ── TC-14: Sign out ends session and redirects ────────────────
  it('TC-14: Sign out button logs out admin and redirects to login', () => {
    cy.get('[data-cy="nav-signout"]', { timeout: 10000 })
      .should('be.visible')
      .click();
    cy.url({ timeout: 15000 }).should('include', '/login');
    cy.get('[data-cy="login-email"]', { timeout: 10000 })
      .should('be.visible');

    // Verify protected route now redirects back to login
    cy.visit('/dashboard', { failOnStatusCode: false });
    cy.url({ timeout: 10000 }).should('include', '/login');

    cy.log('✅ TC-14 PASSED: Sign out clears session correctly');
  });

});
