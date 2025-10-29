/// <reference types="cypress" />

describe("Register", () => {
  it("Deve cadastrar um novo usuário", () => {
    const timestamp = new Date().getTime();

    cy.visit("https://automationexercise.com");

    cy.get('a[href="/login"]').click();

    cy.get('[data-qa="signup-name"]').type("Emmett Brown");
    cy.get('[data-qa="signup-email"]').type(`qa-tester-${timestamp}@test.com`);
    cy.contains("button", "Signup").click();
    cy.get("#id_gender1").check();
    cy.get('[data-qa="password"]').type("minhaSenha123", { log: false });
    cy.get("#days").select("5");
    cy.get("#months").select("November");
    cy.get("#years").select("1955");
    cy.get("#newsletter").check();
    cy.get("#optin").check();

    cy.get('[data-qa="first_name"]').type("Emmett");
    cy.get('[data-qa="last_name"]').type("Brown");
    cy.get('[data-qa="company"]').type("Dr. E. Brown Enterprises");
    cy.get('[data-qa="address"]').type("Twin Pines Mall, Hill Valley");
    cy.get('[data-qa="address2"]').type("Laboratório Secreto");
    cy.get('[data-qa="country"]').select("United States");
    cy.get('[data-qa="state"]').type("California");
    cy.get('[data-qa="city"]').type("Hill Valley");
    cy.get('[data-qa="zipcode"]').type("95420");
    cy.get('[data-qa="mobile_number"]').type("+1 555 1985");

    cy.get('[data-qa="create-account"]').click();
    cy.contains("Account Created!").should("be.visible");
    cy.url().should("includes", "account_created");
  });
});
