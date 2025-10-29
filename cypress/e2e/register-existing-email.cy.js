describe('Register inválido', () => {
  it('Deve exibir erro ao tentar cadastrar um e-mail já registrado', () => {
    cy.fixture('user').then((user) => {
      cy.visit('https://automationexercise.com');

      cy.get('a[href="/login"]').click();

      cy.contains('New User Signup!').should('be.visible');

      cy.get('[data-qa="signup-name"]').type('Usuário Existente');
      cy.get('[data-qa="signup-email"]').type(user.email);
      cy.get('[data-qa="signup-button"]').click();

      cy.contains('Email Address already exist!').should('be.visible');
    });
  });
});
