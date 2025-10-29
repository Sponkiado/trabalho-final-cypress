describe('Logout', () => {
  it('Deve fazer logout com sucesso', () => {
    cy.fixture('user').then((user) => {
      cy.visit('https://automationexercise.com/login');

      cy.get('[data-qa="login-email"]').type(user.email);
      cy.get('[data-qa="login-password"]').type(user.password, { log: false });
      cy.get('[data-qa="login-button"]').click();

      cy.contains('Logged in as').should('be.visible');

      cy.contains('Logout').click();

      cy.url().should('include', '/login');
      cy.contains('Login to your account').should('be.visible');
    });
  });
});
