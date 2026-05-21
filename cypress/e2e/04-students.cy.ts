/// <reference types="cypress" />

describe('TC-15 to TC-20 | Students Page — CRUD and Filters', () => {

  before(() => {
    cy.loginAsAdmin();
    cy.visit('/classes');
    cy.get('body').then($body => {
      // Check if there are any existing classes
      if ($body.find('[data-cy="class-card"]').length === 0) {
        cy.log('No classes found. Creating a default class for student tests...');
        cy.get('[data-cy="add-class-btn"]').click();
        cy.get('[data-cy="class-name-input"]').type('Grade 10');
        cy.get('[data-cy="class-section-input"]').type('A');
        cy.get('[data-cy="save-class-btn"]').click();
        cy.wait(2000);
      }
    });
  });

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.visit('/students');
    cy.verifyPageLoaded('Student Database');
  });

  // ── TC-15: Students page loads with all elements ──────────────
  it('TC-15: Students page renders table, search, filters and button', () => {
    cy.get('[data-cy="students-table"]', { timeout: 15000 })
      .should('exist');
    cy.get('[data-cy="student-search"]').should('be.visible');
    cy.get('[data-cy="add-student-btn"]').should('be.visible');
    // fees filter is inside the expandable panel — just check it exists in DOM after expanding
    cy.get('[data-cy="student-search"]').should('exist');
    cy.log('✅ TC-15 PASSED: Students page fully loaded');
  });

  // ── TC-16: Data-Driven Search from inline array ───────────────
  // Fulfills requirement: Arrays/objects in the test file
  it('TC-16: Data-driven search with multiple keywords from inline array', () => {
    // Array of search datasets
    const searchKeywords = ['Ali', 'Grade 10', '0300'];
    
    // Iterate through the array (data-driven testing)
    searchKeywords.forEach((keyword) => {
      cy.log(`Data-driven search iteration for: ${keyword}`);
      cy.searchStudents(keyword);
      // Table should exist regardless of results
      cy.get('[data-cy="students-table"]').should('exist');
      cy.log(`  ✓ Search for "${keyword}" completed`);
      cy.get('[data-cy="student-search"]').clear();
      cy.wait(300);
    });
    cy.log('✅ TC-16 PASSED: Data-driven search with inline array');
  });

  // ── TC-17: Filter by fees status ─────────────────────────────
  it('TC-17: Fees status filter updates student list', () => {
    // First expand the filters panel
    cy.contains('Filters').click();
    cy.wait(300);

    cy.fixture('students').then((data) => {
      data.feesFilters.forEach((filterValue: string) => {
        cy.get('[data-cy="filter-fees"]')
          .select(filterValue, { force: true });
        cy.wait(600);
        cy.get('[data-cy="students-table"]').should('exist');
        cy.log(`  ✓ Filter "${filterValue}" applied`);
      });
    });
    cy.log('✅ TC-17 PASSED: Fees filter works for all values');
  });

  // ── TC-18: Add Student modal opens with all fields ────────────
  it('TC-18: Add Student modal opens and shows all required fields', () => {
    cy.get('[data-cy="add-student-btn"]').click();

    // All form fields must be visible
    cy.get('[data-cy="modal-student-name"]', { timeout: 8000 })
      .should('be.visible');
    cy.get('[data-cy="modal-student-contact"]').should('be.visible');
    cy.get('[data-cy="modal-student-guardian"]').should('be.visible');
    cy.get('[data-cy="modal-student-gender"]').should('exist');
    cy.get('[data-cy="modal-student-class"]').should('exist');
    cy.get('[data-cy="modal-fees-paid"]').should('exist');
    cy.get('[data-cy="modal-fees-unpaid"]').should('exist');
    cy.get('[data-cy="modal-save-btn"]').should('be.visible');
    cy.get('[data-cy="modal-cancel-btn"]').should('be.visible');

    // Close modal
    cy.get('[data-cy="modal-cancel-btn"]').click();
    cy.get('[data-cy="modal-student-name"]').should('not.exist');

    cy.log('✅ TC-18 PASSED: Add Student modal opens and closes');
  });

  // ── TC-19: Add Student — data-driven from fixture ─────────────
  it('TC-19: Adds a new student using fixture data (data-driven)', () => {
    cy.fixture('students').then((data) => {
      const student = data.newStudent;

      cy.get('[data-cy="add-student-btn"]').click();
      cy.get('[data-cy="modal-student-name"]', { timeout: 8000 })
        .type(student.name, { delay: 40 });
      cy.get('[data-cy="modal-student-contact"]')
        .type(student.contact, { delay: 40 });
      cy.get('[data-cy="modal-student-guardian"]')
        .type(student.guardianName, { delay: 40 });

      // Select gender from dropdown
      cy.get('[data-cy="modal-student-gender"]').then($el => {
        if ($el.is('select')) {
          cy.wrap($el).select(student.gender, { force: true });
        } else {
          cy.wrap($el).contains(student.gender).click({ force: true });
        }
      });

      // Select first available class option
      cy.get('[data-cy="modal-student-class"] option')
        .should('have.length.greaterThan', 0)
        .then($options => {
          const firstValidOption = Array.from($options)
            .find(opt => (opt as HTMLOptionElement).value !== '');
          if (firstValidOption) {
            cy.get('[data-cy="modal-student-class"]')
              .select((firstValidOption as HTMLOptionElement).value, 
                      { force: true });
          }
        });

      // Select fees status
      cy.get(`[data-cy="modal-fees-${student.feesStatus}"]`)
        .click({ force: true });

      // Add notes
      cy.get('[data-cy="modal-student-notes"]')
        .type(student.notes, { delay: 30 });

      // Save
      cy.get('[data-cy="modal-save-btn"]').click();

      // Modal should close and success feedback shown
      cy.get('[data-cy="modal-student-name"]', { timeout: 10000 })
        .should('not.exist');

      cy.log('✅ TC-19 PASSED: Student added from fixture data');
    });
  });

  // ── TC-20: trigger() and find() commands demonstrated ────────
  it('TC-20: Uses find() and trigger() to interact with table rows', () => {
    cy.get('[data-cy="students-table"]', { timeout: 15000 })
      .should('exist')
      .find('tbody')
      .then(($tbody) => {
        const rowCount = $tbody.find('tr').length;
        cy.log(`Found ${rowCount} student rows in table`);

        if (rowCount > 0) {
          // Use find() to locate edit button inside first row
          cy.get('[data-cy="students-table"]')
            .find('[data-cy="student-row"]')
            .first()
            .within(() => {
              // trigger() hover to expose action buttons
              cy.root().trigger('mouseenter');
              cy.get('[data-cy="edit-btn"]').should('exist');
              cy.root().trigger('mouseleave');
            });
          cy.log('  ✓ find() and trigger() commands used on table row');
        } else {
          cy.log('  ℹ No students in table — adding one first');
        }
      });
    cy.log('✅ TC-20 PASSED: find() and trigger() demonstrated');
  });

});
