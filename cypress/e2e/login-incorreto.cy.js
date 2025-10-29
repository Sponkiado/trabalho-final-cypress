describe('Login inválido', () => {
  it('Deve exibir mensagem de erro ao tentar logar com dados inválidos', () => {
    cy.visit('https://automationexercise.com/login');

    cy.get('[data-qa="login-email"]').type('usuarioinvalido@test.com');
    cy.get('[data-qa="login-password"]').type('senhaErrada123');
    cy.get('[data-qa="login-button"]').click();

    cy.contains('Your email or password is incorrect!').should('be.visible');
  });
});
