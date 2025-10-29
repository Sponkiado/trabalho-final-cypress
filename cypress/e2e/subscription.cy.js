describe('Subscription', () => {
  it('Deve validar o campo de inscrição no rodapé', () => {
    cy.visit('https://automationexercise.com');

    cy.scrollTo('bottom');
    cy.contains('Subscription').should('be.visible');

    cy.get('#susbscribe_email').type('testecypress@hotmiau.com.br');
    cy.get('#subscribe').click();

    cy.contains('You have been successfully subscribed!').should('be.visible');
  });
});
