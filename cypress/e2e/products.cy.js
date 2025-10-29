describe('Products', () => {
  it('Deve exibir os produtos e acessar o detalhe do primeiro', () => {
    cy.visit('https://automationexercise.com');

    cy.contains('Products').click();
    cy.contains('All Products').should('be.visible');

    cy.get('.features_items .product-image-wrapper').first().within(() => {
      cy.contains('View Product').click();
    });

    cy.url().should('include', '/product_details');
    cy.get('.product-information').should('be.visible');

    cy.contains(/Category/i).should('exist');
    cy.contains('Rs.').should('exist');
    cy.contains(/Availability/i).should('exist');
    cy.contains(/Condition/i).should('exist');
    cy.contains(/Brand/i).should('exist');
  });
});
