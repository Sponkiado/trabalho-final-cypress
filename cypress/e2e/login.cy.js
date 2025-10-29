describe('Login', () => {
  it('Deve fazer login com sucesso', () => {
    cy.fixture('user').then((user) => {
      cy.visit('https://automationexercise.com/login');

      cy.get('[data-qa="login-email"]').type(user.email);
      cy.get('[data-qa="login-password"]').type(user.password, { log: false });
      cy.get('[data-qa="login-button"]').click();

      cy.contains('Logged in as').should('be.visible');
    });
  });
});
