describe("KMD Crypto Radar dashboard", () => {
  it("loads the dashboard and shows market data", () => {
    cy.visit("/");

    // App shell renders
    cy.get("[data-testid=app-shell]").should("exist");
    cy.get("[data-testid=app-title]")
      .should("exist")
      .and("contain.text", "KMD Crypto Radar");

    // Initially we might be loading
    cy.get("[data-testid=market-loading]").should("exist");

    // Wait for rows to appear
    cy.get("[data-testid=token-row]", { timeout: 15000 }).should(
      "have.length.greaterThan",
      0
    );

    // Table exists
    cy.get("[data-testid=token-table]").should("exist");
  });

  it("selects a token and shows its price chart", () => {
    cy.visit("/");

    // Wait for tokens
    cy.get("[data-testid=token-row]", { timeout: 15000 }).should(
      "have.length.greaterThan",
      0
    );

    // Click first token row
    cy.get("[data-testid=token-row]").first().click();

    // Badge should appear
    cy.get("[data-testid=selected-token-badge]").should("exist");

    // Chart should render
    cy.get("[data-testid=price-chart]").should("exist");
  });
});
