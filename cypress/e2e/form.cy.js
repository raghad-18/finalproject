/* eslint-env mocha */
describe("Create Set Form and Add Card Form Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
  });

  it("Happy Path - Create Set Successfully", () => {
    cy.contains("Card Sets").click();
    cy.get('[data-cy="toggle_form"]').click();
    cy.get('[data-cy="set_form"]').should("be.visible");
    cy.get('[data-cy="set_form"] input#titleInput').type("My New Set");

    cy.get('[data-cy="set_form"] input[type="submit"]').click();
    cy.contains("My New Set").should("exist");
  });

  it("Unhappy Path - Empty Title Should Show Error", () => {
    cy.contains("Card Sets").click();
    cy.get('[data-cy="toggle_form"]').click();

    cy.get('[data-cy="set_form"]').within(() => {
      cy.get("input#titleInput").clear();
      cy.root().submit();
    });

    cy.contains("TITLE CANNOT BE EMPTY").should("exist");
  });

  it("Happy Path - Add a New Card Successfully", () => {
    cy.contains("Card Sets").click();
    cy.get(".cardSets").first().click();
    cy.get('[data-cy="toggle_form"]').click();
    cy.get('[data-cy="card_form"] input#termInput').type("Physics");
    cy.get('[data-cy="card_form"] input#descriptionInput').type(
      "Study of motion",
    );
    cy.get('[data-cy="card_form"] input[type="submit"]').click();
    cy.contains("Physics").should("exist");
    cy.contains("Study of motion").should("exist");
  });

  it("Unhappy Path - Term Empty Should Show Error", () => {
    cy.contains("Card Sets").click();
    cy.get(".cardSets").first().click();
    cy.get('[data-cy="toggle_form"]').click();
    cy.get('[data-cy="card_form"] input#termInput').clear();
    cy.get('[data-cy="card_form"] input#descriptionInput').type("Something");
    cy.get('[data-cy="card_form"]').submit();
    cy.contains("TERM CANNOT BE EMPTY").should("exist");
  });

  it("Unhappy Path - Description Empty Should Show Error", () => {
    cy.contains("Card Sets").click();
    cy.get(".cardSets").first().click();
    cy.get('[data-cy="toggle_form"]').click();
    cy.get('[data-cy="card_form"] input#termInput').type("Biology");
    cy.get('[data-cy="card_form"] input#descriptionInput').clear();
    cy.get('[data-cy="card_form"]').submit();
    cy.contains("DESCRIPTION CANNOT BE EMPTY").should("exist");
  });

  it("Unhappy Path - Both Empty Should Show Error", () => {
    cy.contains("Card Sets").click();
    cy.get(".cardSets").first().click();
    cy.get('[data-cy="toggle_form"]').click();
    cy.get('[data-cy="card_form"] input#termInput').clear();
    cy.get('[data-cy="card_form"] input#descriptionInput').clear();
    cy.get('[data-cy="card_form"]').submit();
    cy.contains("TERM AND DESCRIPTION CANNOT BE EMPTY").should("exist");
  });
});
