// cypress/e2e/navigation.cy.js
/* eslint-env mocha */
describe("Navigation Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
  });

  it('should navigate to Card Set page when clicking "CARD SETS"', () => {
    cy.contains("Card Sets").click();
    cy.contains("Study Set Library").should("exist");
    cy.contains("Add New Set").should("exist");
    cy.get('[data-cy="toggle_form"]').should("exist");
    cy.get(".setContainer").should("exist");
    cy.get(".cardSets").should("have.length.at.least", 1);
  });

  it('should navigate to About page when clicking "About"', () => {
    cy.contains("About").click();
    cy.contains("About Study Night");
    cy.contains("Flash Cards Anywhere Anytime");
  });

  it('should navigate to Home page when clicking "Home"', () => {
    cy.contains("Home").click();
    cy.url().should("eq", "http://localhost:1234/");
  });
});
